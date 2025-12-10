import { useEffect, useState } from "react";
import { articles, categories } from "@/data/articles";
// แนะนำให้ import Article type เข้ามาด้วยเพื่อให้ Type ปลอดภัยขึ้น (ถ้ามี)
// import { Article } from "@/types/blog"; 

interface DashboardStats {
  totalArticles: number;
  totalCategories: number;
  popularCategory: string;
  recentArticles: any[];
  totalViews: number;
  viewsTrend: string;
  articlesTrend: string;
}

export const useDashboardStats = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalArticles: 0,
    totalCategories: 0,
    popularCategory: "",
    recentArticles: [],
    totalViews: 12453,
    viewsTrend: "-4%",
    articlesTrend: "+12%",
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const calculateStats = () => {
      try {
        // Calculate basic statistics
        const totalArticles = articles.length;
        const totalCategories = categories.length;
        
        // Find most popular category
        const categoryCounts = articles.reduce((acc, article) => {
          // 👇 แก้ไขตรงนี้: ถ้า article.category เป็น undefined ให้ใช้ "Uncategorized" แทน
          const categoryName = article.category || "Uncategorized";
          
          acc[categoryName] = (acc[categoryName] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);
        
        const popularCategory = Object.entries(categoryCounts)
          .sort((a, b) => b[1] - a[1])[0]?.[0] || "No categories";
        
        // Get recent articles (last 5)
        const recentArticles = [...articles]
          .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
          .slice(0, 5);
        
        setStats(prev => ({
          ...prev,
          totalArticles,
          totalCategories,
          popularCategory,
          recentArticles,
        }));
      } catch (error) {
        console.error("Error calculating dashboard stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    calculateStats();
  }, []);

  return { stats, isLoading };
};