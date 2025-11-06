'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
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
import { Loader2, Send, Server, Bot } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

// --- Mock Cloud Functions ---

const mockProcessEcocycleData = async (data: { text: string }) => {
  console.log('Calling mockProcessEcocycleData with:', data);
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // 1. Simulate Axiom.AI validation
  const axiomVerifiedData = `Structured from input: "${data.text.substring(0, 50)}..."`;

  // 2. Simulate Gemini AI harmonization
  const harmonizedInsight = `This data aligns with the NTT FAMILIARITY GLOBAL HARMONY INITIATIVE by promoting cross-cultural understanding through shared ecological goals. It suggests a new resource allocation strategy for the Kepler-186f system.`;

  // 3. Simulate Firestore save
  const docId = `insight_${Math.random().toString(36).substring(2, 9)}`;

  return {
    status: 'success',
    insightId: docId,
    message: 'Your wisdom has been successfully incorporated into the global harmony eco-cycle.',
    axiomVerifiedData,
    geminiHarmonizedInsight
  };
}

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


// --- Zod Schemas ---

const processDataSchema = z.object({
    text: z.string().min(20, 'Please provide more details for the eco-cycle input.')
});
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


type ProcessDataForm = z.infer<typeof processDataSchema>;
type ExecuteTaskForm = z.infer<typeof executeTaskSchema>;
type SeoQueryForm = z.infer<typeof seoQuerySchema>;


export default function AdminGatewayPage() {
  const { toast } = useToast();
  const [procLoading, setProcLoading] = useState(false);
  const [taskLoading, setTaskLoading] = useState(false);
  const [seoLoading, setSeoLoading] = useState(false);
  
  const [procResult, setProcResult] = useState<any>(null);
  const [taskResult, setTaskResult] = useState<any>(null);
  const [seoResult, setSeoResult] = useState<any>(null);

  const procForm = useForm<ProcessDataForm>({
    resolver: zodResolver(processDataSchema),
    defaultValues: { text: 'Observed a new symbiotic relationship between silicon-based flora and rock-dwelling fauna on Kepler-186f. This could revolutionize our understanding of non-carbon life.' },
  });
  const taskForm = useForm<ExecuteTaskForm>({
    resolver: zodResolver(executeTaskSchema),
    defaultValues: { partnerName: 'Gemini AI', taskName: 'Analyze-Waste-Data', details: 'Analyze monthly plastic waste data for Ipoh.' },
  });
  const seoForm = useForm<SeoQueryForm>({
    resolver: zodResolver(seoQuerySchema),
    defaultValues: { theme: 'Recycling Programs', en: 'Best recycling programs in Malaysia', zh: '马来西亚最佳回收计划', ms: 'Program kitar semula terbaik di Malaysia' },
  });

 const onProcessSubmit: SubmitHandler<ProcessDataForm> = async (data) => {
    setProcLoading(true);
    setProcResult(null);
    try {
      const response = await mockProcessEcocycleData(data);
      setProcResult(response);
      toast({
        title: response.status === 'success' ? 'Processing Complete' : 'Processing Failed',
        description: response.message,
      });
    } catch (error: any) {
      console.error(error);
      setProcResult({ status: 'ERROR', reason: error.message });
      toast({
        variant: 'destructive',
        title: 'Error Processing Data',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setProcLoading(false);
    }
  };

  const onTaskSubmit: SubmitHandler<ExecuteTaskForm> = async (data) => {
    setTaskLoading(true);
    setTaskResult(null);
    try {
      const response = await mockExecuteEcocycleTask(data);
      setTaskResult(response);
      toast({
        title: 'Task Execution Complete',
        description: `Status: ${response.status}`,
      });
    } catch (error: any) {
      console.error(error);
      setTaskResult({ status: 'ERROR', reason: error.message });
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
      const response = await mockRunTripleLanguageSEO(payload);
      setSeoResult(response);
      toast({
        title: 'SEO Query Sent',
        description: `Theme: ${response.theme}`,
      });
    } catch (error: any) {
      console.error(error);
      setSeoResult({ status: 'ERROR', reason: error.message });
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
          AI Integration Gateway
        </h2>
        <p className="text-muted-foreground">
          Interface to execute and monitor backend AI functions and partner integrations.
        </p>
      </div>

       {/* Process Ecocycle Data */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bot className="text-accent" /> Process Ecocycle Data</CardTitle>
            <CardDescription>
              Calls the core `processEcocycleData` function for Axiom.AI validation and Gemini.AI harmonization.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
                <Form {...procForm}>
                <form onSubmit={procForm.handleSubmit(onProcessSubmit)} className="space-y-4">
                    <FormField control={procForm.control} name="text" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Ecocycle Input</FormLabel>
                        <FormControl><Textarea {...field} className="min-h-[150px]" /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )} />
                    <Button type="submit" disabled={procLoading} className="w-full">
                    {procLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                    Process Data
                    </Button>
                </form>
                </Form>
                {procResult ? (
                <div className="rounded-md bg-muted/50 p-4 text-sm space-y-4">
                    <div>
                        <h4 className="font-semibold text-accent">Axiom.AI Verified Data:</h4>
                        <p className="mt-1 font-mono text-xs break-all">{procResult.axiomVerifiedData || JSON.stringify(procResult, null, 2)}</p>
                    </div>
                    <Separator />
                    <div>
                        <h4 className="font-semibold text-primary">Gemini Harmonized Insight:</h4>
                         <p className="mt-1 whitespace-pre-wrap">{procResult.geminiHarmonizedInsight || "No insight generated."}</p>
                    </div>
                     <Separator />
                     <div>
                        <h4 className="font-semibold">Function Result:</h4>
                        <pre className="mt-1 whitespace-pre-wrap break-all text-xs">{JSON.stringify({status: procResult.status, insightId: procResult.insightId, message: procResult.message}, null, 2)}</pre>
                    </div>
                </div>
                ) : (
                 <div className="flex items-center justify-center rounded-md border border-dashed text-muted-foreground p-4">
                    {procLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : <p>Results will appear here.</p>}
                 </div>
                )}
            </div>
          </CardContent>
        </Card>

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <Server className="h-5 w-5 text-muted-foreground" />
              <h3 className="text-lg font-medium">Legacy Functions</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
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
                        <FormItem><FormLabel>Chinese Query</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormMessage>
                      )} />
                      <FormField control={seoForm.control} name="ms" render={({ field }) => (
                        <FormItem><FormLabel>Malay Query</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormMessage>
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
