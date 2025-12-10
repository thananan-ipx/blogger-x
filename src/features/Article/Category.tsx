"use client"

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { useArticles } from "@/hooks/useArticles";
import { useCategories } from "@/hooks/useCategories";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleCard from "@/features/Article/components/ArticleCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

export default function CategoryPage() {
  const params = useParams();
  
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  
  const [visibleArticles, setVisibleArticles] = useState(8);
  
  const { data: categories = [], isLoading: categoriesLoading } = useCategories();
  const { data: articles = [], isLoading: articlesLoading } = useArticles();
  
  const category = categories.find(cat => cat.slug === slug);
  
  const categoryArticles = category 
    ? articles.filter(article => article.category?.toLowerCase() === category.name.toLowerCase())
    : [];
  
  const loadMoreArticles = () => {
    setVisibleArticles(prev => Math.min(prev + 8, categoryArticles.length));
  };

  if (categoriesLoading || articlesLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <div className="text-center">
            <p>Loading category...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
            <p className="text-muted-foreground mb-6">The category you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link href="/" className="text-primary hover:underline">
              Return to Homepage
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container py-8">
          <Link href="/" className="flex items-center text-muted-foreground hover:text-primary mb-6">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
            <p className="text-muted-foreground">
              Browse all articles related to {category.name}
            </p>
          </div>
          
          {categoryArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {categoryArticles.slice(0, visibleArticles).map(article => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
              
              {visibleArticles < categoryArticles.length && (
                <div className="flex justify-center">
                  <Button 
                    onClick={loadMoreArticles}
                    className="bg-game-700 hover:bg-game-800 text-white"
                  >
                    Load More
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <h2 className="text-xl font-medium mb-2">No articles found</h2>
              <p className="text-muted-foreground mb-6">
                There are currently no articles in this category.
              </p>
              <Link href="/">
                <Button className="bg-game-700 hover:bg-game-800 text-white">
                  Browse All Articles
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}