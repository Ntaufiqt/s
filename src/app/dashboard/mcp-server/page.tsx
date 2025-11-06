'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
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
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Send } from 'lucide-react';

const taskSchema = z.object({
  taskName: z.string().min(3, 'Task name is required.'),
  taskDetails: z.string().min(10, 'Please provide more details for the task.'),
});

type TaskFormInputs = z.infer<typeof taskSchema>;

// Mock function to simulate submitting a task to the MCP Server
const mockSubmitMcpTask = async (data: TaskFormInputs) => {
  console.log('Submitting task to MCP Server:', data);
  await new Promise(resolve => setTimeout(resolve, 1500));
  return {
    status: 'SUCCESS',
    taskId: `MCP_${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
    message: `Task '${data.taskName}' has been queued for execution.`,
  };
};

export default function McpServerPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const form = useForm<TaskFormInputs>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      taskName: '',
      taskDetails: '',
    },
  });

  const onSubmit: SubmitHandler<TaskFormInputs> = async (data) => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await mockSubmitMcpTask(data);
      setResult(response);
      toast({
        title: 'Task Submitted',
        description: response.message,
      });
    } catch (error: any) {
      setResult({ status: 'ERROR', message: error.message });
      toast({
        variant: 'destructive',
        title: 'Error Submitting Task',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          MCP Server Interface
        </h2>
        <p className="text-muted-foreground">
          Submit and monitor tasks for the Malaysian Control Program Server.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Submit New Task</CardTitle>
            <CardDescription>
              Define a new task for the MCP Server to execute.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="taskName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 'Process-Monthly-Data'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="taskDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Details</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Provide details and parameters for the task."
                          className="min-h-[120px]"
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
                    <Send className="mr-2 h-4 w-4" />
                  )}
                  Submit to MCP Server
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Task Submission Result</CardTitle>
            <CardDescription>
              The result from the server will appear here.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[300px]">
            {isLoading && (
              <div className="flex h-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {result && (
              <div className="rounded-md bg-muted/50 p-4 text-sm space-y-2">
                 <h4 className="font-semibold">Submission Status:</h4>
                 <p className={`font-mono text-xs ${result.status === 'SUCCESS' ? 'text-accent' : 'text-destructive'}`}>{result.status}</p>
                 <h4 className="font-semibold pt-2">Message:</h4>
                 <p className="font-mono text-xs">{result.message}</p>
                 {result.taskId && (
                    <>
                        <h4 className="font-semibold pt-2">Task ID:</h4>
                        <p className="font-mono text-xs">{result.taskId}</p>
                    </>
                 )}
              </div>
            )}
            {!isLoading && !result && (
              <div className="flex h-full items-center justify-center text-center text-muted-foreground">
                <p>Results will be displayed here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}