"use client"

import { useRouter } from "next/navigation";
import AdminHeader from "@/components/AdminHeader";
import ArticleForm from "@/features/Article/components/ArticleForm";
import { toast } from "@/hooks/use-toast";
import { Article } from "@/types/blog";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateArticle } from "@/hooks/useArticles";

export default function NewArticlePage() {
  const router = useRouter();
  const createArticleMutation = useCreateArticle();
  
  const handleSubmit = async (articleData: Partial<Article>) => {
    try {
      console.log("Creating new article:", articleData);
      
      // Generate slug if empty
      if (!articleData.slug && articleData.title) {
        articleData.slug = articleData.title
          .toLowerCase()
          .replace(/[^\w\s]/gi, '')
          .replace(/\s+/g, '-');
      }
      
      // Make sure categories is an array
      if (!articleData.categories) {
        articleData.categories = [];
      }
      
      // If the legacy category field is set but categories array is empty,
      // move it to the categories array
      if (articleData.category && articleData.categories.length === 0) {
        articleData.categories = [articleData.category];
      }
      
      await createArticleMutation.mutateAsync(articleData);
      
      toast({
        title: "Article created",
        description: "Your article has been created successfully.",
      });
      
      // Redirect to articles list
      router.push("/admin/articles");
    } catch (error) {
      console.error("Error creating article:", error);
      toast({
        title: "Error",
        description: "Failed to create article. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <AdminHeader title="New Article" />
      
      <main className="p-6 max-w-5xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Create a new post</h1>
          <div className="flex items-center text-sm text-muted-foreground mt-1">
            <span>Dashboard</span>
            <ChevronRight className="h-4 w-4 mx-1" />
            <span>Blog</span>
            <ChevronRight className="h-4 w-4 mx-1" />
            <span>Create</span>
          </div>
        </div>
        
        <ArticleForm onSubmit={handleSubmit} />
        
        <div className="flex items-center justify-end space-x-2 mt-6">
          <Button type="button" variant="outline" onClick={() => router.push("/admin/articles")}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            form="article-form" 
            className="bg-primary hover:bg-primary/90"
            disabled={createArticleMutation.isPending}
          >
            {createArticleMutation.isPending ? 'Creating...' : 'Create post'}
          </Button>
        </div>
      </main>
    </div>
  );
}