import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'home-hero-1');
  const secondImage = PlaceHolderImages.find(p => p.id === 'home-secondary-1');

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <section className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight mb-4">
          Welcome to Article Echo
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
          A place where conversations begin and ideas flourish. Dive into our articles and join the discussion.
        </p>
        <Button asChild size="lg">
          <Link href="/blog">
            Explore Articles <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </section>

      <section className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-headline text-3xl font-semibold">Engage with Content</h2>
          <p className="text-muted-foreground">
            Our platform is designed for meaningful interaction. Read, rate, and comment on articles that matter to you. Your feedback shapes the conversation and helps highlight the most insightful perspectives.
          </p>
           <p className="text-muted-foreground">
            Whether you're a casual reader or a passionate contributor, you'll find a community that values your voice. Share your thoughts, debate ideas, and connect with others who share your interests.
          </p>
          <p className="text-muted-foreground">
            We believe in the power of collaborative thinking. By providing a space for open dialogue, we aim to foster a deeper understanding of complex topics and inspire new ways of thinking.
          </p>
        </div>
        <div className="space-y-8">
          {heroImage && (
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  data-ai-hint={heroImage.imageHint}
                />
              </CardContent>
            </Card>
          )}
          {secondImage && (
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                 <Image
                  src={secondImage.imageUrl}
                  alt={secondImage.description}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  data-ai-hint={secondImage.imageHint}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
