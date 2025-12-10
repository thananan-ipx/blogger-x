"use client"

import { useState } from "react";
import Link from "next/link";
import { useArticles } from "@/hooks/useArticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleCard from "@/features/Article/components/ArticleCard";
import FeaturedArticle from "@/features/Article/components/FeaturedArticle";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { data: articles = [], isLoading } = useArticles();
  const [visibleArticles, setVisibleArticles] = useState(4);
  
  const featuredArticles = articles.filter(article => article.featured);
  const regularArticles = articles.filter(article => !article.featured);
  
  const loadMoreArticles = () => {
    setVisibleArticles(prev => Math.min(prev + 4, regularArticles.length));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <div className="text-center">
            <p>Loading articles...</p>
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
        <section className="container py-8">
          <h1 className="text-4xl font-bold mb-2 game-gradient-text">Latest Gaming News</h1>
          <p className="text-muted-foreground mb-8">Stay updated with the pulse of the gaming world</p>
          
          {featuredArticles.length > 0 && (
            <div className="mb-12">
              <FeaturedArticle article={featuredArticles[0]} />
            </div>
          )}
          
          {featuredArticles.length > 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {featuredArticles.slice(1, 3).map(article => (
                <ArticleCard key={article.id} article={article} featured />
              ))}
            </div>
          )}
          
          {regularArticles.length > 0 && (
            <>
              <h2 className="text-2xl font-bold mb-6">More Gaming News</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {regularArticles.slice(0, visibleArticles).map(article => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
              
              {visibleArticles < regularArticles.length && (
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
          )}
          
          {articles.length === 0 && (
            <div className="text-center py-12">
              <h2 className="text-xl font-medium mb-2">No articles found</h2>
              <p className="text-muted-foreground">
                There are currently no articles published.
              </p>
            </div>
          )}
        </section>
        
        <section className="bg-card py-16">
          <div className="container">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Subscribe to Our Newsletter</h2>
              <p className="text-muted-foreground">Get the latest gaming news delivered straight to your inbox</p>
            </div>
            <div className="max-w-md mx-auto flex gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
              <Button className="bg-game-700 hover:bg-game-800 text-white">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}