'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  simulateEnvironmentalIntervention,
  type SimulateEnvironmentalInterventionOutput,
} from '@/ai/flows/simulate-environmental-interventions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Beaker, Loader2, BarChart, FileText, CheckCircle } from 'lucide-react';

const formSchema = z.object({
  galacticRegion: z.string().min(3, 'Galactic region is required.'),
  interventionType: z.string({ required_error: 'Please select an intervention type.' }),
  interventionDetails: z.string().min(50, 'Please provide detailed intervention parameters (at least 50 characters).'),
});

export function SimulationForm() {
  const [simulationResult, setSimulationResult] = useState<SimulateEnvironmentalInterventionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      galacticRegion: '',
      interventionDetails: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSimulationResult(null);
    try {
      const result = await simulateEnvironmentalIntervention(values);
      setSimulationResult(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Running Simulation',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Simulation Parameters</CardTitle>
          <CardDescription>Define the intervention you wish to simulate.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="galacticRegion" render={({ field }) => (
                <FormItem>
                  <FormLabel>Galactic Region</FormLabel>
                  <FormControl><Input placeholder="e.g., Kepler-186 System" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="interventionType" render={({ field }) => (
                <FormItem>
                  <FormLabel>Intervention Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select a type" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="atmospheric_adjustment">Atmospheric Adjustment</SelectItem>
                      <SelectItem value="biodiversity_enhancement">Biodiversity Enhancement</SelectItem>
                      <SelectItem value="terraforming">Terraforming</SelectItem>
                      <SelectItem value="water_seeding">Water Seeding</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="interventionDetails" render={({ field }) => (
                <FormItem>
                  <FormLabel>Intervention Details</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe the intervention..." className="min-h-[120px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Beaker className="mr-2 h-4 w-4" />}
                Run Simulation
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {isLoading && (
          <Card className="flex h-full min-h-[400px] items-center justify-center border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin" />
              <p className="text-lg font-medium">AXIOM.AI is running simulations...</p>
              <p className="text-sm">Please wait a moment.</p>
            </div>
          </Card>
        )}
        {!isLoading && !simulationResult && (
          <Card className="flex h-full min-h-[400px] items-center justify-center border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-medium">Simulation Results</p>
              <p className="text-sm">Your predicted outcomes will appear here.</p>
            </div>
          </Card>
        )}
        {simulationResult && (
          <>
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="font-headline">Simulation Complete</CardTitle>
                    <CardDescription>Results for {form.getValues('galacticRegion')}.</CardDescription>
                  </div>
                  <BarChart className="h-6 w-6 text-accent" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-2 flex justify-between text-sm font-medium">
                    <span>Predicted Stability Score</span>
                    <span className="text-accent">{simulationResult.stabilityScore}%</span>
                  </div>
                  <Progress value={simulationResult.stabilityScore} className="h-2" />
                </div>
                <div>
                  <h4 className="font-semibold">Predicted Outcome:</h4>
                  <p className="text-sm text-muted-foreground">{simulationResult.predictedOutcome}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" />Ecological Balance</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">{simulationResult.ecologicalBalanceChanges}</p></CardContent>
            </Card>
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader><CardTitle className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-accent" />Recommendations</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">{simulationResult.recommendations}</p></CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
