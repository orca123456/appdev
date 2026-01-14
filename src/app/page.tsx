import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/shared/logo';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-bike-new');

  return (
    <div className="relative flex flex-col min-h-screen">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover -z-10"
          priority
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />

      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <Logo className="text-white" />
          </div>
          <div className="flex lg:flex-1 lg:justify-end gap-x-4">
            <Button asChild variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
              <a href="https://app.davao.gov.ph/" target="_blank" rel="noopener noreferrer">Admin</a>
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-grow flex flex-col justify-end">
        <div className="text-white px-6 pb-20 sm:pb-32 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
              Explore Davao City on Two Wheels
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/80">
              The fun, convenient, and eco-friendly way to get around town.
            </p>
            <div className="mt-10 flex items-center gap-x-4">
                <div className="bg-white text-black p-2 rounded-md">
                    <svg width="24" height="24" viewBox="0 0 46 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.2598 44L14.7798 26.6H0.839844L12.5398 17.6L7.49984 0L22.2598 12.32L37.0198 0L31.9798 17.6L44.1598 26.6H29.7398L22.2598 44Z" fill="black"/>
                    </svg>
                </div>
              <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg flex-grow sm:flex-grow-0">
                <Link href="/dashboard">Find a Ride &rarr;</Link>
              </Button>
            </div>
          </div>
      </main>
    </div>
  );
}
