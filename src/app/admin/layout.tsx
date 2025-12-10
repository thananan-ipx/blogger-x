"use client"

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader"; // Note: Title might need adjustment per page, or keep it generic/useContext

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!user) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex flex-col flex-1">
        {/* Note: Title logic might be needed if you want it dynamic based on page */}
        {/* For now, we can render just the children which might include specific headers or adjust AdminHeader */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}