// src/features/Article/AdminEditArticle.tsx

"use client"

import { useRouter, useParams } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import ArticleForm from "./components/ArticleForm";
import { toast } from "@/hooks/use-toast";
import { Article } from "@/types/blog";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useArticleById, useUpdateArticle } from "@/hooks/useArticles";

const AdminEditArticle = () => {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { data: article, isLoading, error } = useArticleById(id);
  
  const updateArticleMutation = useUpdateArticle();

  const handleSubmit = async (formData: Partial<Article>) => {
    if (!id) return;
    
    try {
      console.log("Updating article:", id, formData);
      
      await updateArticleMutation.mutateAsync({ id: id, articleData: formData });
      
      toast({
        title: "Article updated",
        description: "Your article has been updated successfully.",
      });
      
      router.push("/admin/articles");

    } catch (err) {
      console.error("Error updating article:", err);
      toast({
        title: "Error",
        description: "Failed to update article. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <div className="flex-1">
          <AdminHeader title="Edit Article" />
          <main className="p-6 text-center">Loading article details...</main>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <div className="flex-1">
          <AdminHeader title="Error" />
          <main className="p-6 text-center">
            <h1 className="text-xl text-destructive">Failed to load article.</h1>
            <p className="text-muted-foreground">The article may not exist or an error occurred.</p>
            <Button variant="link" onClick={() => router.push("/admin/articles")}>
              Back to Articles
            </Button>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex-1">
        <AdminHeader title="Edit Article" />
        <main className="p-6 max-w-5xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Edit post</h1>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
              <span>Dashboard</span>
              <ChevronRight className="h-4 w-4 mx-1" />
              <span>Blog</span>
              <ChevronRight className="h-4 w-4 mx-1" />
              <span>Edit</span>
            </div>
          </div>
          
          <ArticleForm article={article} onSubmit={handleSubmit} />
          
          <div className="flex items-center justify-end space-x-2 mt-6">
            <Button type="button" variant="outline" onClick={() => router.push("/admin/articles")}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              form="article-form" 
              className="bg-primary hover:bg-primary/90"
              disabled={updateArticleMutation.isPending}
            >
              {updateArticleMutation.isPending ? 'Saving...' : 'Save changes'}
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminEditArticle;