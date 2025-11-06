import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const simulations = [
  {
    id: 'SIM001',
    region: 'Andromeda',
    type: 'Atmospheric Adjustment',
    outcome: 'Positive',
    score: 88,
  },
  {
    id: 'SIM002',
    region: 'Kepler-186f',
    type: 'Biodiversity Enhancement',
    outcome: 'Stable',
    score: 75,
  },
  {
    id: 'SIM003',
    region: 'Orion Nebula',
    type: 'Terraforming',
    outcome: 'Warning',
    score: 42,
  },
  {
    id: 'SIM004',
    region: 'TRAPPIST-1 System',
    type: 'Water Seeding',
    outcome: 'Positive',
    score: 92,
  },
];

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
          <Avatar className="h-24 w-24 border-4 border-accent">
            <AvatarImage src="https://picsum.photos/seed/user-avatar/96/96" />
            <AvatarFallback>AE</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline">Astro Explorer</CardTitle>
            <CardDescription className="text-accent">
              Galactic Ecologist, Level 12
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <p className="text-muted-foreground">
            Dedicated to the study and preservation of celestial ecosystems. My
            work focuses on simulating interventions to promote long-term
            stability and biodiversity across the galaxy.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Simulation History</CardTitle>
          <CardDescription>
            A log of your recent environmental intervention simulations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Simulation ID</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Intervention Type</TableHead>
                <TableHead>Stability Score</TableHead>
                <TableHead className="text-right">Outcome</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {simulations.map((sim) => (
                <TableRow key={sim.id}>
                  <TableCell className="font-medium">{sim.id}</TableCell>
                  <TableCell>{sim.region}</TableCell>
                  <TableCell>{sim.type}</TableCell>
                  <TableCell>{sim.score}%</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={
                        sim.outcome === 'Warning' ? 'destructive' : 'secondary'
                      }
                      className={cn(
                        sim.outcome === 'Positive' &&
                          'border-transparent bg-accent text-accent-foreground hover:bg-accent/80'
                      )}
                    >
                      {sim.outcome}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
