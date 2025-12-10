// src/hooks/useArticles.ts (ฉบับอัปเดต)

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Article } from '@/types/blog';
import { Database } from '@/integrations/supabase/types';

type DatabaseArticle = Database['public']['Tables']['articles']['Row'];
type InsertArticle = Database['public']['Tables']['articles']['Insert'];
type UpdateArticle = Database['public']['Tables']['articles']['Update'];

// Transform database article to frontend Article type
const transformDatabaseArticle = (dbArticle: DatabaseArticle): Article => ({
  id: dbArticle.id,
  title: dbArticle.title,
  slug: dbArticle.slug,
  excerpt: dbArticle.excerpt,
  content: dbArticle.content,
  coverImage: dbArticle.cover_image || '/placeholder.svg',
  category: dbArticle.category || undefined,
  categories: dbArticle.categories || [],
  author: {
    name: dbArticle.author_name,
    avatar: dbArticle.author_avatar || '/placeholder.svg',
  },
  publishedAt: dbArticle.published_at,
  featured: dbArticle.featured || false,
});

// Transform frontend Article to database insert format
const transformToInsertArticle = (article: Partial<Article>): InsertArticle => ({
  title: article.title!,
  slug: article.slug!,
  excerpt: article.excerpt!,
  content: article.content!,
  cover_image: article.coverImage,
  category: article.category,
  categories: article.categories || [],
  author_name: article.author?.name || 'Admin User',
  author_avatar: article.author?.avatar || '/placeholder.svg',
  featured: article.featured || false,
});

export const useArticles = () => {
  return useQuery({
    queryKey: ['articles'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('published_at', { ascending: false });

      if (error) {
        throw new Error(`Failed to fetch articles: ${error.message}`);
      }

      return data.map(transformDatabaseArticle);
    },
  });
};

// Fetches a single article by its slug
export const useArticle = (slug: string) => {
  return useQuery({
    queryKey: ['article', slug],
    queryFn: async () => {
      if (!slug) return null;
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          return null; // Article not found
        }
        throw new Error(`Failed to fetch article: ${error.message}`);
      }

      return data ? transformDatabaseArticle(data) : null;
    },
    enabled: !!slug, // Only run if slug is available
  });
};

// ✨ NEW: Fetches a single article by its ID
export const useArticleById = (id: string | undefined) => {
  return useQuery({
    queryKey: ['article', id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) {
        if (error.code === 'PGRST116') {
          return null; // Not found
        }
        throw new Error(`Failed to fetch article by ID: ${error.message}`);
      }
      return data ? transformDatabaseArticle(data) : null;
    },
    enabled: !!id, // Query will only run if the id exists.
  });
};


export const useCreateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (articleData: Partial<Article>) => {
      const insertData = transformToInsertArticle(articleData);
      
      const { data, error } = await supabase
        .from('articles')
        .insert(insertData)
        .select()
        .single();

      if (error) {
        throw new Error(`Failed to create article: ${error.message}`);
      }

      return transformDatabaseArticle(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
};

export const useUpdateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, articleData }: { id: string; articleData: Partial<Article> }) => {
      const updateData: UpdateArticle = {
        title: articleData.title,
        slug: articleData.slug,
        excerpt: articleData.excerpt,
        content: articleData.content,
        cover_image: articleData.coverImage,
        category: articleData.category,
        categories: articleData.categories,
        author_name: articleData.author?.name,
        author_avatar: articleData.author?.avatar,
        featured: articleData.featured,
      };

      // Remove undefined properties so they don't overwrite existing data
      Object.keys(updateData).forEach(key =>
        (updateData as Partial<UpdateArticle>)[key as keyof UpdateArticle] === undefined &&
        delete (updateData as Partial<UpdateArticle>)[key as keyof UpdateArticle]
      );

      const { data, error } = await supabase
        .from('articles')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        throw new Error(`Failed to update article: ${error.message}`);
      }

      return transformDatabaseArticle(data);
    },
    onSuccess: (updatedArticle) => {
      // Invalidate queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      queryClient.invalidateQueries({ queryKey: ['article', updatedArticle.id] });
      queryClient.invalidateQueries({ queryKey: ['article', updatedArticle.slug] });
    },
  });
};

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('articles')
        .delete()
        .eq('id', id);

      if (error) {
        throw new Error(`Failed to delete article: ${error.message}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
};