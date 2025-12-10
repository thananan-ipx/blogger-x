"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Calendar, File, Home, ListFilter, Settings, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const AdminSidebar = () => {
  const pathname = usePathname();
  const { hasRole } = useAuth();
  
  const menuItems = [
    {
      title: "Dashboard",
      href: "/admin",
      icon: Home,
      requiredRole: "admin" as const,
    },
    {
      title: "Articles",
      href: "/admin/articles",
      icon: File,
      requiredRole: "writer" as const,
    },
    {
      title: "Categories",
      href: "/admin/categories",
      icon: ListFilter,
      requiredRole: "writer" as const,
    },
    {
      title: "Events",
      href: "/admin/events",
      icon: Calendar,
      requiredRole: "writer" as const,
    },
    {
      title: "Users",
      href: "/admin/users",
      icon: Users,
      requiredRole: "admin" as const,
    },
    {
      title: "Settings",
      href: "/admin/settings",
      icon: Settings,
      requiredRole: "admin" as const,
    },
  ];

  return (
    <div className="w-64 border-r border-border bg-card min-h-screen py-4 hidden md:block">
      <div className="px-4 py-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold game-gradient-text">BloggerX</span>
        </Link>
        <div className="text-sm text-muted-foreground mt-1">Admin Dashboard</div>
      </div>
      <nav className="mt-8 px-2">
        <ul className="space-y-1">
          {menuItems.filter(item => hasRole(item.requiredRole)).map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default AdminSidebar;