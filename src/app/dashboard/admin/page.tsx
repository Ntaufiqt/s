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
import { Separator } from '@/components/ui/separator';

// Mock functions to simulate Firebase Cloud Function calls
const mockExecuteEcocycleTask = async (data: any) => {
  console.log('Calling mockExecuteEcocycleTask with:', data);
  await new Promise(resolve => setTimeout(resolve, 1500));
  if (data.partnerName !== 'Gemini AI' && data.partnerName !== 'AI Butler Sebastian') {
    return { status: 'FAILURE', reason: 'Unauthorized partner or missing partner context.' };
  }
  return { status: 'SUCCESS', results: `Task '${data.taskName}' completed successfully.` };
};

const mockRunTripleLanguageSEO = async (data: any) => {
  console.log('Calling mockRunTripleLanguageSEO with:', data);
  await new Promise(resolve => setTimeout(resolve, 1500));
  return {
    status: 'SEO_QUERY_SENT',
    theme: data.queryObject.theme,
    timestamp: new Date().toISOString(),
  };
};


const executeTaskSchema = z.object({
  partnerName: z.string().min(1, 'Partner name is required.'),
  taskName: z.string().min(1, 'Task name is required.'),
  details: z.string().min(1, 'Details are required.'),
});

const seoQuerySchema = z.object({
  theme: z.string().min(1, 'Theme is required.'),
  en: z.string().min(1, 'English query is required.'),
  zh: z.string().min(1, 'Chinese query is required.'),
  ms: z.string().min(1, 'Malay query is required.'),
});

type ExecuteTaskForm = z.infer<typeof executeTaskSchema>;
type SeoQueryForm = z.infer<typeof seoQuerySchema>;

export default function AdminGatewayPage() {
  const { toast } = useToast();
  const [taskLoading, setTaskLoading] = useState(false);
  const [seoLoading, setSeoLoading] = useState(false);
  const [taskResult, setTaskResult] = useState<any>(null);
  const [seoResult, setSeoResult] = useState<any>(null);

  const taskForm = useForm<ExecuteTaskForm>({
    resolver: zodResolver(executeTaskSchema),
    defaultValues: { partnerName: 'Gemini AI', taskName: 'Analyze-Waste-Data', details: 'Analyze monthly plastic waste data for Ipoh.' },
  });

  const seoForm = useForm<SeoQueryForm>({
    resolver: zodResolver(seoQuerySchema),
    defaultValues: { theme: 'Recycling Programs', en: 'Best recycling programs in Malaysia', zh: '马来西亚最佳回收计划', ms: 'Program kitar semula terbaik di Malaysia' },
  });

  const onTaskSubmit: SubmitHandler<ExecuteTaskForm> = async (data) => {
    setTaskLoading(true);
    setTaskResult(null);
    try {
      // In a real app, you would call your Firebase Function here
      // const functions = getFunctions(app);
      // const executeEcocycleTask = httpsCallable(functions, 'executeEcocycleTask');
      // const response = await executeEcocycleTask(data);
      const response = await mockExecuteEcocycleTask(data);
      setTaskResult(response);
      toast({
        title: 'Task Execution Complete',
        description: `Status: ${response.status}`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Executing Task',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setTaskLoading(false);
    }
  };

  const onSeoSubmit: SubmitHandler<SeoQueryForm> = async (data) => {
    setSeoLoading(true);
    setSeoResult(null);
    const payload = { queryObject: data };
    try {
      // In a real app, you would call your Firebase Function here
      // const functions = getFunctions(app);
      // const runTripleLanguageSEO = httpsCallable(functions, 'runTripleLanguageSEO');
      // const response = await runTripleLanguageSEO(payload);
      const response = await mockRunTripleLanguageSEO(payload);
      setSeoResult(response);
      toast({
        title: 'SEO Query Sent',
        description: `Theme: ${response.theme}`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Running SEO Query',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setSeoLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          AXIOM.AI Gateway
        </h2>
        <p className="text-muted-foreground">
          Interface to execute and monitor Firebase Cloud Functions for partner integrations.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Execute Ecocycle Task */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Execute Ecocycle Task</CardTitle>
            <CardDescription>
              Call the `executeEcocycleTask` Cloud Function with specified parameters.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...taskForm}>
              <form onSubmit={taskForm.handleSubmit(onTaskSubmit)} className="space-y-4">
                <FormField control={taskForm.control} name="partnerName" render={({ field }) => (
                  <FormItem><FormLabel>Partner Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={taskForm.control} name="taskName" render={({ field }) => (
                  <FormItem><FormLabel>Task Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={taskForm.control} name="details" render={({ field }) => (
                  <FormItem><FormLabel>Details</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" disabled={taskLoading} className="w-full">
                  {taskLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  Execute Task
                </Button>
              </form>
            </Form>
            {taskResult && (
              <div className="mt-6 rounded-md bg-muted/50 p-4 text-sm">
                <h4 className="font-semibold">Function Result:</h4>
                <pre className="mt-2 whitespace-pre-wrap break-all">{JSON.stringify(taskResult, null, 2)}</pre>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Run Triple Language SEO */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Run Triple-Language SEO</CardTitle>
            <CardDescription>
              Call the `runTripleLanguageSEO` Cloud Function with a query object.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...seoForm}>
              <form onSubmit={seoForm.handleSubmit(onSeoSubmit)} className="space-y-4">
                 <FormField control={seoForm.control} name="theme" render={({ field }) => (
                  <FormItem><FormLabel>Theme</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={seoForm.control} name="en" render={({ field }) => (
                  <FormItem><FormLabel>English Query</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={seoForm.control} name="zh" render={({ field }) => (
                  <FormItem><FormLabel>Chinese Query</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={seoForm.control} name="ms" render={({ field }) => (
                  <FormItem><FormLabel>Malay Query</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" disabled={seoLoading} className="w-full">
                  {seoLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  Run SEO Query
                </Button>
              </form>
            </Form>
            {seoResult && (
              <div className="mt-6 rounded-md bg-muted/50 p-4 text-sm">
                <h4 className="font-semibold">Function Result:</h4>
                <pre className="mt-2 whitespace-pre-wrap break-all">{JSON.stringify(seoResult, null, 2)}</pre>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
