'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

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

// Mock function to simulate the getGeminiAICoaching Cloud Function call
const mockGetGeminiAICoaching = async (data: { query: string }) => {
  console.log('Calling mockGetGeminiAICoaching with:', data);
  await new Promise(resolve => setTimeout(resolve, 1500));
  return {
    status: 'success',
    result: {
      insight: `Based on the Ecocycle data, here is the detailed coaching aligned with NTT Familiarity Global Harmony Initiative. (Query: ${data.query})`,
      educationDetails: 'This section provides in-detail context and explanation, avoiding difficult terminology.'
    }
  };
};

const formSchema = z.object({
  query: z.string().min(20, {
    message: 'Please provide a detailed query for coaching (at least 20 characters).',
  }),
});

type CoachingResult = {
  insight: string;
  educationDetails: string;
}

export function InsightsGenerator() {
  const [coachingResult, setCoachingResult] = useState<CoachingResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setCoachingResult(null);
    try {
      const response = await mockGetGeminiAICoaching(values);
      if (response.status === 'success') {
        setCoachingResult(response.result);
      } else {
         toast({
          variant: 'destructive',
          title: 'Error Generating Coaching',
          description: 'The AI service returned an error.',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Coaching',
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
          <CardTitle className="font-headline">Get AI Coaching</CardTitle>
          <CardDescription>
            Enter your query below to receive detailed insights and coaching from Gemini AI, aligned with the NTT Global Harmony Initiative.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="query"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Coaching Query</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Explain the impact of microplastics on the local marine ecosystem and suggest three community actions.'"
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
                Get Gemini Coaching
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Gemini AI Coaching Response</CardTitle>
          <CardDescription>
            Insights and guidance will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[300px] text-sm">
          {isLoading && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {coachingResult && (
            <div className="space-y-6 text-foreground/90">
              <div>
                <h4 className='font-semibold mb-2'>Insight:</h4>
                <p>{coachingResult.insight}</p>
              </div>
               <div>
                <h4 className='font-semibold mb-2'>Educational Details:</h4>
                <p>{coachingResult.educationDetails}</p>
              </div>
            </div>
          )}
          {!isLoading && !coachingResult && (
            <div className="flex h-full items-center justify-center text-center text-muted-foreground">
              <p>Your generated insights will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
