'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeDataForRecommendations, AnalyzeDataForRecommendationsOutput } from '@/ai/flows/analyze-data-for-recommendations';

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
import { FileScan, Loader2, CheckCircle } from 'lucide-react';

const formSchema = z.object({
  environmentData: z.string().min(100, {
    message: 'Please provide comprehensive data for analysis (at least 100 characters).',
  }),
});

export function AnalysisTool() {
  const [recommendations, setRecommendations] = useState<AnalyzeDataForRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      environmentData: 'Sample data: Atmospheric readings from Kepler-186f show elevated methane levels (CH4: 0.5%) and a stable oxygen concentration at 20.9%. Soil analysis indicates high nutrient density but low microbial diversity. Recent seismic activity registered at 2.1 on the Richter scale. Water purity is high, with trace elements of silicon and iron. Flora consists mainly of hardy, silicon-based lifeforms. Fauna is sparse, limited to microscopic organisms in water sources. No signs of industrial pollutants detected.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await analyzeDataForRecommendations(values);
      setRecommendations(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Analyzing Data',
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
          <CardTitle className="font-headline">Analyze Environment</CardTitle>
          <CardDescription>
            Input raw data from sensor readings, ecological surveys, or atmospheric scans for AXIOM.AI to process.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="environmentData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Environmental Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your raw data here. JSON, CSV, or plain text formats are acceptable."
                        className="min-h-[250px] font-mono text-xs"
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
                  <FileScan className="mr-2 h-4 w-4" />
                )}
                Analyze Data
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Analysis & Recommendations</CardTitle>
          <CardDescription>
            Tailored recommendations from AXIOM.AI will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[300px] text-sm">
          {isLoading && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {recommendations && (
             <div className="space-y-6 text-foreground/90">
                <div className="space-y-2">
                    <h3 className="font-semibold flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-accent"/> AXIOM.AI Recommendation</h3>
                    <div className="rounded-md border border-border/50 bg-muted/30 p-4 text-sm">
                    {recommendations.recommendations.split('\n').map((paragraph, i) => (
                        <p key={i} className="mb-2 last:mb-0">{paragraph}</p>
                    ))}
                    </div>
                </div>
            </div>
          )}
          {!isLoading && !recommendations && (
            <div className="flex h-full items-center justify-center text-center text-muted-foreground">
              <p>Your analysis results will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
