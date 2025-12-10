
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Article } from "@/types/blog";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

const ArticleCard = ({ article, featured = false }: ArticleCardProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link href={`/article/${article.slug}`}>
      <Card className={`game-card border-border/40 overflow-hidden ${featured ? 'md:h-full' : ''}`}>
        <div className="relative">
          <img
            src={article.coverImage}
            alt={article.title}
            className="game-card-image"
          />
          <div className="absolute top-2 right-2">
            <Badge className="bg-game-600 hover:bg-game-700">
              {article.category}
            </Badge>
          </div>
        </div>
        <CardContent className={`p-4 ${featured ? 'md:p-6' : ''}`}>
          <h3 className={`font-bold ${featured ? 'text-2xl md:text-3xl mb-3' : 'text-xl mb-2'} line-clamp-2`}>
            {article.title}
          </h3>
          <p className="text-muted-foreground line-clamp-2 mb-2">{article.excerpt}</p>
        </CardContent>
        <CardFooter className="px-4 py-3 border-t border-border/40 bg-card/50 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="h-6 w-6 rounded-full"
            />
            <span className="text-sm text-muted-foreground">{article.author.name}</span>
          </div>
          <span className="text-xs text-muted-foreground">{formattedDate}</span>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ArticleCard;
