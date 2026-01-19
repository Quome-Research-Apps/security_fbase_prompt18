import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flag, Route, Wrench } from 'lucide-react';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

const features = [
  {
    icon: <Flag className="h-8 w-8 text-primary" />,
    title: 'Report with Ease',
    description: 'Quickly submit issues using our simple, intuitive form. Add photos and precise locations.',
    image: PlaceHolderImages.find((img) => img.id === 'report'),
  },
  {
    icon: <Route className="h-8 w-8 text-primary" />,
    title: 'Smart Routing',
    description: 'Our AI automatically sends your report to the right city department, ensuring a fast response.',
    image: PlaceHolderImages.find((img) => img.id === 'route'),
  },
  {
    icon: <Wrench className="h-8 w-8 text-primary" />,
    title: 'Track Resolution',
    description: 'Stay informed with real-time status updates and see problems get solved in your community.',
    image: PlaceHolderImages.find((img) => img.id === 'resolve'),
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[70vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl font-headline">
            Your City, Your Voice.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
            Report civic issues, track their resolution, and help build a better community together.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/report">
                Report an Issue <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/issues">View Public Map</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="container mx-auto py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl font-headline">
            A Transparent Process
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From reporting to resolution, see how Civitas Connect makes civic engagement simple and effective.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
