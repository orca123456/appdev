import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bike');

  return (
    <div className="relative flex flex-col min-h-screen">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover z-0"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent z-10" />

      <header className="relative inset-x-0 top-0 z-20">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <Logo className="text-white" />
          </div>
          <div className="flex lg:flex-1 lg:justify-end gap-x-4">
            <Button asChild variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
              <Link href="/admin">Admin</Link>
            </Button>
            <Button asChild variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
                <Link href="/login">Login</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="relative flex-grow flex flex-col justify-end z-20">
        <div className="text-white px-6 pb-20 sm:pb-32 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
              Explore Davao City on Two Wheels
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/80">
              The fun, convenient, and eco-friendly way to get around town.
            </p>
            <div className="mt-10 flex items-center gap-x-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg flex-grow sm:flex-grow-0">
                <Link href="/dashboard">Find a Ride &rarr;</Link>
              </Button>
            </div>
          </div>
      </main>
    </div>
  );
}
