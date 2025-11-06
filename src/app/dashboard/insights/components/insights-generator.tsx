'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateEcologicalInsights } from '@/ai/flows/generate-ecological-insights';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { BrainCircuit, Loader2 } from 'lucide-react';

const formSchema = z.object({
  planetaryData: z.string().min(50, {
    message: 'Please provide detailed planetary data (at least 50 characters).',
  }),
});

export function InsightsGenerator() {
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      planetaryData: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setInsight(null);
    try {
      const result = await generateEcologicalInsights(values);
      setInsight(result.insights);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Insights',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Generate Insights</CardTitle>
          <CardDescription>
            Enter planetary data below. For example, include details about
            atmosphere, temperature, biodiversity, and any observed anomalies.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="planetaryData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Planetary Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Kepler-186f: 78% Nitrogen, 21% Oxygen, average temp 5°C. Recent solar flare activity detected..."
                        className="min-h-[200px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <BrainCircuit className="mr-2 h-4 w-4" />
                )}
                Generate Insights
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">AXIOM.AI Response</CardTitle>
          <CardDescription>
            Insights and recommendations will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[300px] text-sm">
          {isLoading && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {insight && (
            <div className="space-y-4 text-foreground/90">
              {insight.split('\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}
          {!isLoading && !insight && (
            <div className="flex h-full items-center justify-center text-center text-muted-foreground">
              <p>Your generated insights will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
