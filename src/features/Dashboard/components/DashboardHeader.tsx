
import { Calendar, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from 'next/link';

const DashboardHeader = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <div className="flex items-center text-muted-foreground text-sm">
          <Calendar className="h-4 w-4 mr-2" />
          {currentDate}
        </div>
      </div>
      <div className="flex gap-3">
        <Link href="/admin/articles/new">
          <Button className="flex items-center gap-2 shadow-sm">
            <Plus className="h-4 w-4" />
            New Article
          </Button>
        </Link>
        <Link href="/admin/events">
          <Button variant="outline" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Manage Events
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default DashboardHeader;
