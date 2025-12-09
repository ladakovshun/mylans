import { notFound } from 'next/navigation';
import Image from 'next/image';
import { articles, comments as allComments, users } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, UserCircle } from 'lucide-react';
import CommentsSection from '@/components/comments-section';

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const articleComments = allComments.filter((c) => c.articleId === article.id);
  const image = PlaceHolderImages.find((p) => p.id === article.imageId);

  return (
    <article>
      {image && (
        <div className="relative h-64 md:h-96 w-full">
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
      )}

      <div className="container mx-auto px-4 -mt-16 md:-mt-24 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card p-8 rounded-lg shadow-xl">
            <h1 className="font-headline text-3xl md:text-5xl font-bold tracking-tight mb-4">
              {article.title}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <UserCircle className="h-4 w-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(article.publishedDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>

            <div
              className="prose dark:prose-invert max-w-none text-foreground/90"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
          
          <div className="mt-12">
            <CommentsSection articleId={article.id} initialComments={articleComments} allUsers={users} />
          </div>
        </div>
      </div>
    </article>
  );
}
