import Image from 'next/image';
import Link from 'next/link';
import { articles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BlogIndexPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Our Blog</h1>
        <p className="max-w-xl mx-auto text-lg text-muted-foreground mt-4">
          Insights, stories, and discussions on a variety of topics.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => {
          const image = PlaceHolderImages.find((p) => p.id === article.imageId);
          return (
            <Card key={article.id} className="flex flex-col overflow-hidden group">
              {image && (
                <div className="overflow-hidden">
                    <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={800}
                    height={400}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-ai-hint={image.imageHint}
                    />
                </div>
              )}
              <CardHeader className="flex-1">
                <Badge variant="secondary" className="w-fit mb-2">{article.author}</Badge>
                <CardTitle className="font-headline text-xl leading-tight">
                    <Link href={`/blog/${article.slug}`} className="hover:text-primary transition-colors">
                        {article.title}
                    </Link>
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground pt-2">
                  Published on {new Date(article.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                    <Link href={`/blog/${article.slug}`}>
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
