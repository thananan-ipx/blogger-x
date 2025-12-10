
import AdminLayout from "@/components/AdminLayout";
import { FileText, Users, BarChart, ArrowUp, ArrowDown } from "lucide-react";
import StatsCard from "./components/StatsCard";
import RecentArticlesTable from "./components/RecentArticlesTable";
import DashboardHeader from "./components/DashboardHeader";
import { useDashboardStats } from "./hooks/useDashboardStats";

const AdminDashboard = () => {
  const { stats, isLoading } = useDashboardStats();

  if (isLoading) {
    return (
      <AdminLayout title="Dashboard">
        <div className="p-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading dashboard...</p>
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Dashboard">
      <div className="p-6 bg-background min-h-screen">
        <DashboardHeader />
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Articles"
            value={stats.totalArticles}
            icon={FileText}
            description="from last month"
            trend={{
              value: stats.articlesTrend,
              isPositive: true
            }}
          />
          
          <StatsCard
            title="Categories"
            value={stats.totalCategories}
            icon={Users}
            description={`Most popular: ${stats.popularCategory}`}
          />
          
          <StatsCard
            title="Total Views"
            value={stats.totalViews.toLocaleString()}
            icon={BarChart}
            description="from last week"
            trend={{
              value: stats.viewsTrend,
              isPositive: false
            }}
          />
        </div>
        
        {/* Recent Articles Table */}
        <RecentArticlesTable articles={stats.recentArticles} />
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
