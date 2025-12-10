
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Article } from "@/types/blog";

interface FeaturedArticleProps {
  article: Article;
}

const FeaturedArticle = ({ article }: FeaturedArticleProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="relative h-[500px] overflow-hidden rounded-xl game-card">
      <img
        src={article.coverImage}
        alt={article.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent">
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="mb-4 flex items-center space-x-2">
            <Badge className="bg-game-600 hover:bg-game-700">
              {article.category}
            </Badge>
            <span className="text-sm text-muted-foreground">{formattedDate}</span>
          </div>
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">{article.title}</h2>
          <p className="mb-6 text-muted-foreground md:text-lg md:w-3/4">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="h-8 w-8 rounded-full"
              />
              <span className="text-sm font-medium">{article.author.name}</span>
            </div>
            <Link href={`/article/${article.slug}`}>
              <Button className="bg-game-700 hover:bg-game-800 text-white">
                Read More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedArticle;
