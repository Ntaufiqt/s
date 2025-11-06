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
import { analyzeProjectTask, type AnalyzeProjectTaskOutput } from '@/ai/flows/analyze-project-task';

const formSchema = z.object({
  taskDescription: z.string().min(20, {
    message: 'Please provide a detailed task description (at least 20 characters).',
  }),
});

export function InsightsGenerator() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeProjectTaskOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      taskDescription: 'Develop the initial user authentication flow, integrating Google Sign-in for the Sincere Honest Trustworthy Intermediary access.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await analyzeProjectTask(values);
      setAnalysisResult(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Analyzing Task',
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
          <CardTitle className="font-headline">Analyze Project Task</CardTitle>
          <CardDescription>
            Enter a task description to get an AI-driven analysis for complexity, required skills, and an action plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="taskDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Task Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Develop the user authentication flow...'"
                        className="min-h-[150px]"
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
                Analyze Task
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">AIPMS Analysis</CardTitle>
          <CardDescription>
            Results from the AI Project Manager.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[300px] text-sm">
          {isLoading && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {analysisResult && (
            <div className="space-y-4 text-foreground/90">
              <div>
                <h4 className='font-semibold mb-1'>Complexity</h4>
                <p className="text-muted-foreground">{analysisResult.complexity}</p>
              </div>
               <div>
                <h4 className='font-semibold mb-1'>Required Skill Sets</h4>
                <p className="text-muted-foreground">{analysisResult.skillSets.join(', ')}</p>
              </div>
              <div>
                <h4 className='font-semibold mb-1'>Action Plan</h4>
                <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                  {analysisResult.actionPlan.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {!isLoading && !analysisResult && (
            <div className="flex h-full items-center justify-center text-center text-muted-foreground">
              <p>Your task analysis will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
