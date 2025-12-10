
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useCategories } from "@/hooks/useCategories";
import { Article } from "@/types/blog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useDropzone } from "react-dropzone";
import ContentSection from "@/components/WYSIWYGEditor";
import { Badge } from "@/components/ui/badge";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface ArticleFormProps {
  article?: Article;
  onSubmit: (article: Partial<Article>) => void;
}

const ArticleForm = ({ article, onSubmit }: ArticleFormProps) => {
  const [formData, setFormData] = useState<Partial<Article>>(
    article || {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      coverImage: "/placeholder.svg",
      categories: [], // Ensure categories is always an array
      author: {
        name: "Admin User",
        avatar: "/placeholder.svg",
      },
      featured: false,
    }
  );

  const { data: categories = [], isLoading: categoriesLoading } = useCategories();

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData((prev) => ({
          ...prev,
          coverImage: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });
  
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [propertiesOpen, setPropertiesOpen] = useState(true);
  const [enableComments, setEnableComments] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Ensure that formData.categories is always an array
  const selectedCategories = Array.isArray(formData.categories) ? formData.categories : [];

  const handleCategorySelect = (categoryName: string) => {
    setFormData((prev) => {
      const currentCategories = Array.isArray(prev.categories) ? prev.categories : [];
      
      // Toggle category - if already selected, remove it, otherwise add it
      if (currentCategories.includes(categoryName)) {
        return {
          ...prev,
          categories: currentCategories.filter((cat) => cat !== categoryName),
        };
      } else {
        return {
          ...prev,
          categories: [...currentCategories, categoryName],
        };
      }
    });
  };

  // const handleFeaturedChange = (checked: boolean) => {
  //   setFormData((prev) => ({ ...prev, featured: checked }));
  // };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate slug if empty
    if (!formData.slug && formData.title) {
      formData.slug = formData.title
        .toLowerCase()
        .replace(/[^\w\s]/gi, '')
        .replace(/\s+/g, '-');
    }
    
    // Set current date if new article
    if (!article) {
      formData.publishedAt = new Date().toISOString();
    }
    
    // Convert categories back to single category for compatibility with existing code
    // This is temporary until the backend is updated to support multiple categories
    if (formData.categories && formData.categories.length > 0) {
      formData.category = formData.categories[0];
    }
    
    onSubmit(formData);
  };

  return (
    <form id="article-form" onSubmit={handleSubmit} className="space-y-6">
      {/* Details Section */}
      <Collapsible 
        open={detailsOpen} 
        onOpenChange={setDetailsOpen} 
        className="border rounded-lg overflow-hidden"
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-card hover:bg-muted/50">
          <div className="flex flex-col items-start">
            <h2 className="font-medium">Details</h2>
            <p className="text-sm text-muted-foreground">Title, short description, image...</p>
          </div>
          <ChevronDown className={`h-4 w-4 transition-transform ${detailsOpen ? 'transform rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="p-4 space-y-4 bg-card/50">
          <div>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Post title"
              className="mb-4"
              required
            />
          </div>
          
          <div>
            <Textarea
              id="excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Description"
              rows={3}
              required
            />
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Content Section */}
      <ContentSection
        content={formData.content || "<p>Hello World</p>"}
        onContentChange={(newContent: string) => 
          setFormData(prev => ({ ...prev, content: newContent }))
        }
      />

      {/* Cover Image Section */}
      <div className="border rounded-lg overflow-hidden">
        <div className="p-4 bg-card">
          <h2 className="font-medium">Cover</h2>
        </div>
        <div className="border-t p-4">
          <Card
            {...getRootProps()}
            className={`flex flex-col items-center justify-center p-10 border-dashed border-2 bg-muted/50 ${
              isDragActive ? "bg-primary/10 border-primary" : ""
            }`}
          >
            <input {...getInputProps()} />
            {formData.coverImage ? (
              <img
                src={formData.coverImage}
                alt="Cover preview"
                className="w-20 h-20 mb-4"
              />
            ) : (
              <img
                src="/lovable-uploads/e767d9ec-848e-4812-8c1f-cae75f698ad7.png"
                alt="Upload illustration"
                className="w-20 h-20 mb-4"
              />
            )}
            <h3 className="font-medium">
              {isDragActive ? "Drop the file here..." : "Drop or select file"}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Drop files here or click to <span className="text-primary">browse</span> through your machine.
            </p>
          </Card>
        </div>
      </div>

      {/* Properties Section */}
      <Collapsible 
        open={propertiesOpen} 
        onOpenChange={setPropertiesOpen} 
        className="border rounded-lg overflow-hidden"
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-card hover:bg-muted/50">
          <div className="flex flex-col items-start">
            <h2 className="font-medium">Properties</h2>
            <p className="text-sm text-muted-foreground">Additional functions and attributes...</p>
          </div>
          <ChevronDown className={`h-4 w-4 transition-transform ${propertiesOpen ? 'transform rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="p-4 space-y-4 bg-card/50">
          <div>
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              name="slug"
              value={formData.slug || ""}
              onChange={handleChange}
              placeholder="post-url-slug"
              className="mt-1"
            />
          </div>
          
          {/* Multi-select Categories - Only render if categories data is available */}
          {!categoriesLoading && categories.length > 0 && (
            <div>
              <Label htmlFor="categories">Categories</Label>
              <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={popoverOpen}
                    className="w-full justify-between mt-1 h-auto min-h-10 py-2"
                  >
                    {selectedCategories.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {selectedCategories.map((category) => (
                          <Badge key={category} variant="secondary" className="mr-1 mb-1">
                            {category}
                            <button 
                              className="ml-1 hover:text-destructive" 
                              onClick={(e) => {
                                e.preventDefault();
                                handleCategorySelect(category);
                              }}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Select categories</span>
                    )}
                    <ChevronDown className="h-4 w-4 opacity-50 shrink-0 ml-2" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0" align="start">
                  <Command>
                    <CommandInput placeholder="Search categories..." className="h-9" />
                    <CommandEmpty>No category found.</CommandEmpty>
                    <CommandGroup>
                      {categories.map((category) => (
                        <CommandItem
                          key={category.id}
                          value={category.name}
                          onSelect={() => {
                            handleCategorySelect(category.name);
                          }}
                        >
                          <div className={cn(
                            "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                            selectedCategories.includes(category.name) ? "bg-primary text-primary-foreground" : "opacity-50"
                          )}>
                            {selectedCategories.includes(category.name) && <Check className="h-3 w-3" />}
                          </div>
                          {category.name}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
          )}
          
          {categoriesLoading && (
            <div>
              <Label htmlFor="categories">Categories</Label>
              <p className="text-sm text-muted-foreground mt-1">Loading categories...</p>
            </div>
          )}
          
          <div>
            <Label htmlFor="meta-title">Meta title</Label>
            <Input
              id="meta-title"
              name="metaTitle"
              placeholder="SEO title"
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="meta-description">Meta description</Label>
            <Textarea
              id="meta-description"
              name="metaDescription"
              placeholder="SEO description"
              rows={2}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="meta-keywords">Meta keywords</Label>
            <Input
              id="meta-keywords"
              name="metaKeywords"
              placeholder="keyword1, keyword2, keyword3"
              className="mt-1"
            />
          </div>

          <div>
            <Label>Featured Post</Label>
            <p className="text-sm text-muted-foreground mb-2">
              ตั้งค่าให้บทความนี้เป็นบทความแนะนำ (แสดงในส่วนบนของหน้าแรก)
            </p>
            <RadioGroup
              value={String(formData.featured || false)}
              onValueChange={(value) => {
                setFormData((prev) => ({ ...prev, featured: value === 'true' }));
              }}
              className="flex items-center space-x-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="true" id="featured-yes" />
                <Label htmlFor="featured-yes">ใช่ (Yes)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="false" id="featured-no" />
                <Label htmlFor="featured-no">ไม่ใช่ (No)</Label>
              </div>
            </RadioGroup>
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch
              id="comments"
              checked={enableComments}
              onCheckedChange={setEnableComments}
            />
            <Label htmlFor="comments">Enable comments</Label>
          </div>
          
          {/* <div className="flex items-center space-x-2">
            <Switch
              id="featured"
              checked={formData.featured || false}
              onCheckedChange={handleFeaturedChange}
            />
            <Label htmlFor="featured">Publish</Label>
          </div> */}
        </CollapsibleContent>
      </Collapsible>
    </form>
  );
};

export default ArticleForm;
