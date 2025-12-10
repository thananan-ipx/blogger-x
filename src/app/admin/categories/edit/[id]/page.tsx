"use client"

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import AdminHeader from "@/components/AdminHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// ลบ Textarea ออกเพราะไม่ได้ใช้แล้ว
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ChevronRight } from "lucide-react";

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  
  // แปลง id และกำหนด Type ให้ชัดเจนว่าเป็น string หรือ undefined
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    // ลบ description ออกจาก State
  });

  // ดึงข้อมูล Category เดิมมาแสดง
  useEffect(() => {
    const fetchCategory = async () => {
      if (!id) return;
      
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .eq('id', id) // id ที่ส่งไปต้องเป็น string
          .single();

        if (error) throw error;
        
        if (data) {
          setFormData({
            name: data.name,
            slug: data.slug,
            // ลบการ set description
          });
        }
      } catch (error) {
        console.error("Error fetching category:", error);
        toast.error("Failed to load category details");
        router.push("/admin/categories");
      } finally {
        setIsFetching(false);
      }
    };

    fetchCategory();
  }, [id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return; // เช็คเพื่อความปลอดภัย

    setIsLoading(true);

    try {
      // Auto-generate slug if empty
      const slug = formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

      const { error } = await supabase
        .from('categories')
        .update({
          name: formData.name,
          slug: slug,
          // ลบ description ออกจากการ update
        })
        .eq('id', id);

      if (error) throw error;

      toast.success("Category updated successfully");
      router.push("/admin/categories");
    } catch (error) {
      console.error("Error updating category:", error);
      toast.error("Failed to update category");
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="flex flex-col h-full">
        <AdminHeader title="Edit Category" />
        <div className="flex-1 flex items-center justify-center">
          <p>Loading category...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <AdminHeader title="Edit Category" />
      <main className="p-6 max-w-2xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Edit Category</h1>
          <div className="flex items-center text-sm text-muted-foreground mt-1">
            <span>Dashboard</span>
            <ChevronRight className="h-4 w-4 mx-1" />
            <span>Categories</span>
            <ChevronRight className="h-4 w-4 mx-1" />
            <span>Edit</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-6 rounded-lg border">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g. Technology"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="slug">Slug (Optional)</Label>
            <Input
              id="slug"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              placeholder="e.g. technology"
            />
            <p className="text-xs text-muted-foreground">Leave empty to auto-generate from name</p>
          </div>

          {/* ลบส่วน Input Description ออก */}

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}