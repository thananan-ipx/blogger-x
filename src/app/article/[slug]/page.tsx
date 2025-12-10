"use client"

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image"; // แนะนำให้ใช้ แต่ถ้า URL ภายนอกต้อง config remotePatterns ก่อน ถ้ายังไม่พร้อมใช้ <img> ได้
import { useArticle, useArticles } from "@/hooks/useArticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleCard from "@/features/Article/components/ArticleCard";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const { data: article, isLoading, error } = useArticle(slug);
  const { data: allArticles = [] } = useArticles();
  
  const relatedArticles = article
    ? allArticles
        .filter(a => a.category === article.category && a.id !== article.id)
        .slice(0, 3)
    : [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <div className="text-center">
            <p>Loading article...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Error Loading Article</h1>
            <p className="text-muted-foreground mb-6">There was an error loading the article.</p>
            <Link href="/" className="text-primary hover:underline">
              Return to Homepage
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-6">The article you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link href="/" className="text-primary hover:underline">
              Return to Homepage
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <article className="container py-8">
          <Link href="/" className="flex items-center text-muted-foreground hover:text-primary mb-6">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
          
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              {article.category && (
                <Badge className="bg-game-600 hover:bg-game-700 mb-2">
                  {article.category}
                </Badge>
              )}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{article.title}</h1>
              <div className="flex items-center justify-between py-4 border-y border-border/40">
                <div className="flex items-center space-x-3">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="h-10 w-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium">{article.author.name}</p>
                    <p className="text-sm text-muted-foreground">{formattedDate}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <a href="#" className="text-muted-foreground hover:text-primary">
                    Share
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary">
                    Save
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mb-10">
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-[400px] object-cover rounded-xl mb-8"
              />
              <div 
                className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </div>

          {relatedArticles.length > 0 && (
            <div className="max-w-7xl mx-auto mt-20">
              <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map(relatedArticle => (
                  <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}