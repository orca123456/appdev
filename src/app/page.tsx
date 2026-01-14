import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Map, Zap, BrainCircuit } from 'lucide-react';
import { Logo } from '@/components/shared/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: Map,
    title: 'Real-Time Tracking',
    description: 'Find and track our e-bikes across Davao City with live GPS.',
  },
  {
    icon: Zap,
    title: 'Simple & Fair Pricing',
    description: 'Rent an e-bike with a clear, affordable pricing structure.',
  },
  {
    icon: CheckCircle2,
    title: 'Easy to Use',
    description: 'Unlock, ride, and park with just a few taps on your phone.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Optimized',
    description: 'Our network is powered by AI to ensure bike availability.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-bike');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <Logo />
          </div>
          <div className="flex lg:flex-1 lg:justify-end gap-x-4">
            <Button asChild variant="ghost">
              <Link href="/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign up</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-grow">
        <div className="relative isolate pt-14">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[--primary] to-[--accent] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
              style={{
                clipPath:
                  'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>

          <div className="py-24 sm:py-32 lg:pb-40">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-foreground font-headline sm:text-6xl">
                  Explore Davao on Your Terms
                </h1>
                <p className="mt-6 text-lg leading-8 text-foreground/80">
                  E-Ride Davao offers a smart, eco-friendly way to navigate the city. Grab an e-bike and ride with freedom.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Button asChild size="lg">
                    <Link href="/signup">Get Started</Link>
                  </Button>
                  <Button asChild variant="link" size="lg">
                    <Link href="#">Learn more <span aria-hidden="true">→</span></Link>
                  </Button>
                </div>
              </div>
              <div className="mt-16 flow-root sm:mt-24">
                <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                  {heroImage && (
                    <Image
                      src={heroImage.imageUrl}
                      alt={heroImage.description}
                      data-ai-hint={heroImage.imageHint}
                      width={2432}
                      height={1442}
                      className="rounded-md shadow-2xl ring-1 ring-gray-900/10"
                      priority
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-background py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-primary font-headline">Everything You Need</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-foreground font-headline sm:text-4xl">
                A Better Way to Travel
              </p>
              <p className="mt-6 text-lg leading-8 text-foreground/80">
                From real-time tracking to simple payments, our platform is designed to make your journey seamless.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                {features.map((feature) => (
                  <div key={feature.title} className="relative pl-16">
                    <dt className="text-base font-semibold leading-7 text-foreground font-headline">
                      <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                        <feature.icon className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                      </div>
                      {feature.title}
                    </dt>
                    <dd className="mt-2 text-base leading-7 text-foreground/80">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-background border-t">
        <div className="mx-auto max-w-7xl overflow-hidden px-6 py-12 lg:px-8">
          <p className="text-center text-xs leading-5 text-foreground/60">
            &copy; 2024 E-Ride Davao. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
