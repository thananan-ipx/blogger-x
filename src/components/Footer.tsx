import Link from "next/link";
import { useCategories } from "@/hooks/useCategories";

const Footer = () => {
  const { data: categories = [], isLoading } = useCategories();

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h3 className="text-2xl font-bold game-gradient-text">BloggerX</h3>
            <p className="text-muted-foreground">
              Your source for the latest news, reviews, and industry insights.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-bold text-foreground">Categories</h3>
            <ul className="space-y-2">
              {isLoading ? (
                <li className="text-muted-foreground text-sm">Loading...</li>
              ) : categories.length > 0 ? (
                categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/category/${category.slug}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="text-muted-foreground text-sm">No categories available</li>
              )}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-bold text-foreground">About</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-bold text-foreground">Connect</h3>
            <p className="text-muted-foreground">
              Stay updated with our latest content.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-foreground hover:text-primary">Twitter</a>
              <a href="#" className="text-foreground hover:text-primary">Discord</a>
              <a href="#" className="text-foreground hover:text-primary">YouTube</a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground space-y-2">
          <p>© {new Date().getFullYear()} BloggerX. All rights reserved.</p>
          <p>Site implemented by <span className="text-foreground font-medium">I Progress X Co., Ltd.</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
