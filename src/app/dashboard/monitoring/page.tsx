'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Pie,
  PieChart,
  Cell,
  Label,
  LabelList
} from 'recharts';
import { Leaf, Thermometer, Wind } from 'lucide-react';

const planets = [
  { id: 'kepler_186f', name: 'Kepler-186f' },
  { id: 'trappist_1e', name: 'TRAPPIST-1e' },
  { id: 'proxima_centauri_b', name: 'Proxima Centauri b' },
];

const atmosphericData: { [key: string]: any[] } = {
  kepler_186f: [
    { component: 'Nitrogen', value: 78, fill: 'var(--chart-1)' },
    { component: 'Oxygen', value: 21, fill: 'var(--chart-2)' },
    { component: 'Argon', value: 0.9, fill: 'var(--chart-3)' },
    { component: 'Other', value: 0.1, fill: 'var(--chart-4)' },
  ],
  trappist_1e: [
    { component: 'Carbon Dioxide', value: 95, fill: 'var(--chart-4)' },
    { component: 'Nitrogen', value: 3, fill: 'var(--chart-1)' },
    { component: 'Argon', value: 1.6, fill: 'var(--chart-3)' },
    { component: 'Other', value: 0.4, fill: 'var(--chart-5)' },
  ],
  proxima_centauri_b: [
    { component: 'Hydrogen', value: 73, fill: 'var(--chart-5)' },
    { component: 'Helium', value: 25, fill: 'var(--chart-1)' },
    { component: 'Other', value: 2, fill: 'var(--chart-4)' },
  ],
};

const temperatureData: { [key: string]: any[] } = {
  kepler_186f: [
    { month: 'Jan', temp: -5 }, { month: 'Feb', temp: -2 }, { month: 'Mar', temp: 5 },
    { month: 'Apr', temp: 12 }, { month: 'May', temp: 18 }, { month: 'Jun', temp: 22 },
  ],
  trappist_1e: [
    { month: 'Jan', temp: 15 }, { month: 'Feb', temp: 18 }, { month: 'Mar', temp: 20 },
    { month: 'Apr', temp: 25 }, { month: 'May', temp: 28 }, { month: 'Jun', temp: 30 },
  ],
  proxima_centauri_b: [
    { month: 'Jan', temp: -50 }, { month: 'Feb', temp: -45 }, { month: 'Mar', temp: -40 },
    { month: 'Apr', temp: -30 }, { month: 'May', temp: -25 }, { month: 'Jun', temp: -20 },
  ],
};

const biodiversityData: { [key: string]: any[] } = {
  kepler_186f: [
    { name: 'Flora', value: 400, fill: 'var(--chart-2)' },
    { name: 'Fauna', value: 300, fill: 'var(--chart-4)' },
    { name: 'Microbes', value: 1200, fill: 'var(--chart-5)' },
  ],
  trappist_1e: [
    { name: 'Flora', value: 800, fill: 'var(--chart-2)' },
    { name: 'Fauna', value: 500, fill: 'var(--chart-4)' },
    { name: 'Microbes', value: 2500, fill: 'var(--chart-5)' },
  ],
  proxima_centauri_b: [{ name: 'Microbes', value: 50, fill: 'var(--chart-5)' }],
};

const atmosphericChartConfig = {} satisfies ChartConfig;
const tempChartConfig = { temp: { label: 'Temperature (°C)', color: 'hsl(var(--accent))' } } satisfies ChartConfig;
const biodiversityChartConfig = {} satisfies ChartConfig;

export default function MonitoringPage() {
  const [selectedPlanet, setSelectedPlanet] = useState('kepler_186f');

  const planetName = planets.find(p => p.id === selectedPlanet)?.name || '';

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">
            Planetary Health Metrics
          </h2>
          <p className="text-muted-foreground">
            Select a planet to view its real-time ecological data.
          </p>
        </div>
        <div className="w-full sm:w-64">
          <Select value={selectedPlanet} onValueChange={setSelectedPlanet}>
            <SelectTrigger>
              <SelectValue placeholder="Select a planet" />
            </SelectTrigger>
            <SelectContent>
              {planets.map((planet) => (
                <SelectItem key={planet.id} value={planet.id}>
                  {planet.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center gap-4">
            <Wind className="h-6 w-6 text-accent" />
            <div>
              <CardTitle>Atmospheric Composition</CardTitle>
              <CardDescription>Gases in {planetName}&apos;s atmosphere.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={atmosphericChartConfig}
              className="mx-auto aspect-square max-h-[300px]"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie data={atmosphericData[selectedPlanet]} dataKey="value" nameKey="component" innerRadius={60} strokeWidth={5} >
                  {atmosphericData[selectedPlanet].map((entry) => (
                    <Cell key={`cell-${entry.component}`} fill={entry.fill} />
                  ))}
                   <LabelList
                      dataKey="component"
                      className="fill-background"
                      stroke="none"
                      fontSize={12}
                      formatter={(value: string) => atmosphericChartConfig[value]?.label || value}
                    />
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center gap-4">
            <Thermometer className="h-6 w-6 text-accent" />
            <div>
              <CardTitle>Surface Temperature</CardTitle>
              <CardDescription>Last 6 cycles on {planetName}.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={tempChartConfig} className="h-[300px] w-full">
              <BarChart data={temperatureData[selectedPlanet]}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis unit="°C" />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <Bar dataKey="temp" fill="var(--color-temp)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm lg:col-span-3">
          <CardHeader className="flex flex-row items-center gap-4">
            <Leaf className="h-6 w-6 text-accent" />
            <div>
              <CardTitle>Biodiversity</CardTitle>
              <CardDescription>
                Estimated species count on {planetName}.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={biodiversityChartConfig} className="h-[250px] w-full">
              <BarChart accessibilityLayer data={biodiversityData[selectedPlanet]} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid horizontal={false} />
                <YAxis dataKey="name" type="category" tickLine={false} tickMargin={10} axisLine={false} tick={{ fill: 'var(--foreground)' }} />
                <XAxis type="number" hide />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Bar dataKey="value" layout="vertical" radius={4}>
                  {biodiversityData[selectedPlanet].map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
