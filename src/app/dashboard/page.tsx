import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ShieldCheck, TrendingUp, AlertTriangle } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';

const galaxyMapImage = placeholderImages.placeholderImages.find(
  (img) => img.id === 'galaxy-map'
);

export default function DashboardPage() {
  return (
    <div className="animate-fade-in-up space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">
          Welcome, Astro Explorer
        </h2>
        <p className="text-muted-foreground">
          Here&apos;s the current state of your observed galactic quadrant.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm transition-colors duration-300 hover:border-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stable Systems</CardTitle>
            <ShieldCheck className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,204</div>
            <p className="text-xs text-muted-foreground">
              +12.1% from last cycle
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm transition-colors duration-300 hover:border-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Biodiversity Index
            </CardTitle>
            <TrendingUp className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8.7 / 10</div>
            <p className="text-xs text-muted-foreground">
              +2.5% galactic average
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm transition-colors duration-300 hover:border-destructive">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">32</div>
            <p className="text-xs text-muted-foreground">
              -3 since last cycle
            </p>d
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Interactive Galactic Map</CardTitle>
          <CardDescription>
            Explore regions to monitor planetary health. Feature in
            development.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="group relative aspect-video w-full overflow-hidden rounded-lg">
            {galaxyMapImage && (
              <Image
                src={galaxyMapImage.imageUrl}
                alt={galaxyMapImage.description}
                data-ai-hint={galaxyMapImage.imageHint}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 transition-opacity duration-300 group-hover:opacity-0">
              <p className="text-2xl font-bold text-white drop-shadow-lg">
                Click to Explore
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
