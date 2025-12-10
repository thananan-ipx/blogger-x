
import { useState, useEffect } from 'react';
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, Pencil, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import AdminLayout from '@/components/AdminLayout';
import { Category } from '@/types/blog';

const AdminCategories = () => {
  const { toast } = useToast();
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [formValues, setFormValues] = useState({
    name: '',
    slug: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      if (error) throw error;

      setCategoryList(data || []);
    } catch (error: any) {
      console.error('Error fetching categories:', error);
      toast({
        title: "Error",
        description: "Failed to load categories. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCategory = async () => {
    // Form validation
    if (!formValues.name || !formValues.slug) {
      toast({
        title: "Validation Error",
        description: "Name and slug are required fields.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const { data, error } = await supabase
        .from('categories')
        .insert({
          name: formValues.name,
          slug: formValues.slug,
        })
        .select()
        .single();

      if (error) {
        // Handle duplicate slug error
        if (error.code === '23505') {
          toast({
            title: "Validation Error",
            description: "A category with this slug already exists.",
            variant: "destructive",
          });
          return;
        }
        throw error;
      }

      // Update local state
      setCategoryList([...categoryList, data]);
      
      // Close dialog and reset form
      setOpenCreateDialog(false);
      setFormValues({ name: '', slug: '' });
      
      // Show success toast
      toast({
        title: "Category Created",
        description: `${formValues.name} has been created successfully.`,
      });
    } catch (error: any) {
      console.error('Error creating category:', error);
      toast({
        title: "Error",
        description: "Failed to create category. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditCategory = async () => {
    if (!selectedCategory) return;
    
    // Form validation
    if (!formValues.name || !formValues.slug) {
      toast({
        title: "Validation Error",
        description: "Name and slug are required fields.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const { data, error } = await supabase
        .from('categories')
        .update({
          name: formValues.name,
          slug: formValues.slug,
        })
        .eq('id', selectedCategory.id)
        .select()
        .single();

      if (error) {
        // Handle duplicate slug error
        if (error.code === '23505') {
          toast({
            title: "Validation Error",
            description: "A category with this slug already exists.",
            variant: "destructive",
          });
          return;
        }
        throw error;
      }

      // Update local state
      const updatedCategories = categoryList.map(cat => 
        cat.id === selectedCategory.id ? data : cat
      );
      setCategoryList(updatedCategories);
      
      // Close dialog and reset
      setOpenEditDialog(false);
      setSelectedCategory(null);
      setFormValues({ name: '', slug: '' });
      
      // Show success toast
      toast({
        title: "Category Updated",
        description: `${formValues.name} has been updated successfully.`,
      });
    } catch (error: any) {
      console.error('Error updating category:', error);
      toast({
        title: "Error",
        description: "Failed to update category. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCategory = async () => {
    if (!selectedCategory) return;
    
    try {
      setIsSubmitting(true);

      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', selectedCategory.id);

      if (error) throw error;

      // Update local state
      const filteredCategories = categoryList.filter(cat => cat.id !== selectedCategory.id);
      setCategoryList(filteredCategories);
      
      // Close dialog and reset
      setOpenDeleteDialog(false);
      setSelectedCategory(null);
      
      // Show success toast
      toast({
        title: "Category Deleted",
        description: `The category has been deleted successfully.`,
      });
    } catch (error: any) {
      console.error('Error deleting category:', error);
      toast({
        title: "Error",
        description: "Failed to delete category. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditDialogWithCategory = (category: Category) => {
    setSelectedCategory(category);
    setFormValues({
      name: category.name,
      slug: category.slug,
    });
    setOpenEditDialog(true);
  };

  const openDeleteDialogWithCategory = (category: Category) => {
    setSelectedCategory(category);
    setOpenDeleteDialog(true);
  };

  const slugify = (text: string) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')      // Replace spaces with -
      .replace(/&/g, '-and-')    // Replace & with 'and'
      .replace(/[^\w\-]+/g, '')  // Remove all non-word characters
      .replace(/\-\-+/g, '-');   // Replace multiple - with single -
  };

  const handleNameChange = (value: string) => {
    setFormValues({
      ...formValues,
      name: value,
      // Auto-generate slug from name if slug is empty or if we're creating a new category
      slug: (!formValues.slug || !selectedCategory) ? slugify(value) : formValues.slug,
    });
  };

  return (
    <AdminLayout title="Categories">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Manage Categories</h2>
          <Button 
            onClick={() => {
              setFormValues({ name: '', slug: '' });
              setOpenCreateDialog(true);
            }}
            disabled={isSubmitting}
          >
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-8">
            <p>Loading categories...</p>
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categoryList.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                      No categories found. Create your first category.
                    </TableCell>
                  </TableRow>
                ) : (
                  categoryList.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell>{category.slug}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => openEditDialogWithCategory(category)}
                            disabled={isSubmitting}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-destructive hover:text-destructive"
                            onClick={() => openDeleteDialogWithCategory(category)}
                            disabled={isSubmitting}
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Create Category Dialog */}
        <Dialog open={openCreateDialog} onOpenChange={setOpenCreateDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Category</DialogTitle>
              <DialogDescription>
                Create a new category for your articles. Category names should be unique.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  value={formValues.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Technology"
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input 
                  id="slug" 
                  value={formValues.slug}
                  onChange={(e) => setFormValues({...formValues, slug: e.target.value})}
                  placeholder="e.g. technology"
                  className="font-mono text-sm"
                  disabled={isSubmitting}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  The slug is used in URLs. It should contain only letters, numbers, and hyphens.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setOpenCreateDialog(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateCategory}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Category'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Category Dialog */}
        <Dialog open={openEditDialog} onOpenChange={setOpenEditDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Category</DialogTitle>
              <DialogDescription>
                Update the category details.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Name</Label>
                <Input 
                  id="edit-name" 
                  value={formValues.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <Label htmlFor="edit-slug">Slug</Label>
                <Input 
                  id="edit-slug" 
                  value={formValues.slug}
                  onChange={(e) => setFormValues({...formValues, slug: e.target.value})}
                  className="font-mono text-sm"
                  disabled={isSubmitting}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Changing the slug may break existing links to this category.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setOpenEditDialog(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleEditCategory}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Category Dialog */}
        <AlertDialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the category "{selectedCategory?.name}". 
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={handleDeleteCategory}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Deleting...' : 'Delete'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminCategories;
