'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { classifyWaste, type ClassifyWasteOutput } from '@/ai/flows/classify-waste-flow';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Upload, Loader2, Recycle, Info, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  imageFile: z.instanceof(File).refine(file => file.size > 0, 'Please upload an image.'),
});

function fileToDataUri(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
}

export function WasteClassifierTool() {
  const [result, setResult] = useState<ClassifyWasteOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue('imageFile', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
        const photoDataUri = await fileToDataUri(values.imageFile);
        const classificationResult = await classifyWaste({ photoDataUri });
        setResult(classificationResult);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Classifying Waste',
        description: 'An unexpected error occurred. Please try a different image.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline">Upload Waste Item</CardTitle>
          <CardDescription>Select a photo of a waste item for classification.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div
              className="mt-2 flex justify-center rounded-lg border border-dashed border-border/70 px-6 py-10"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="text-center">
                {preview ? (
                  <Image src={preview} alt="Preview" width={200} height={200} className="mx-auto h-48 w-auto rounded-md object-contain" />
                ) : (
                  <Recycle className="mx-auto h-12 w-12 text-muted-foreground" />
                )}
                <div className="mt-4 flex text-sm leading-6 text-muted-foreground">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer rounded-md font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:text-primary/80"
                  >
                    <span>{preview ? 'Change image' : 'Upload a file'}</span>
                    <Input id="file-upload" name="imageFile" type="file" className="sr-only" ref={fileInputRef} onChange={handleFileChange} accept="image/*" />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs leading-5 text-muted-foreground/80">PNG, JPG, GIF up to 10MB</p>
              </div>
            </div>
             {form.formState.errors.imageFile && <p className='text-sm font-medium text-destructive'>{form.formState.errors.imageFile.message}</p>}
            <Button type="submit" disabled={isLoading || !form.formState.isValid} className="w-full">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
              Classify Item
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {isLoading && (
          <Card className="flex h-full min-h-[400px] items-center justify-center border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin" />
              <p className="text-lg font-medium">Gemini Vision is analyzing...</p>
              <p className="text-sm">Please wait a moment.</p>
            </div>
          </Card>
        )}
        {!isLoading && !result && (
          <Card className="flex h-full min-h-[400px] items-center justify-center border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-medium">Classification Results</p>
              <p className="text-sm">Your item's recycling details will appear here.</p>
            </div>
          </Card>
        )}
        {result && (
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="font-headline">Classification Complete</CardTitle>
                <CardDescription>Analysis results from Gemini Vision.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className='flex items-center gap-2'>
                    <Recycle className={`h-6 w-6 ${result.isRecyclable ? 'text-accent' : 'text-destructive'}`} />
                    <span className='text-lg font-semibold'>{result.isRecyclable ? 'Recyclable' : 'Not Recyclable'}</span>
                    <Badge variant={result.isRecyclable ? 'default' : 'destructive'} className={`${result.isRecyclable ? 'bg-accent text-accent-foreground' : ''}`}>{result.material}</Badge>
                </div>
                 <div className="space-y-3">
                    <h4 className="font-semibold flex items-center"><Info className="mr-2 h-4 w-4 text-primary" />Recycling Instructions</h4>
                    <p className="text-sm text-muted-foreground">{result.recyclingInstructions}</p>
                </div>
                <div className="space-y-3">
                    <h4 className="font-semibold flex items-center"><MapPin className="mr-2 h-4 w-4 text-primary" />Nearest Collection Point</h4>
                    <p className="text-sm text-muted-foreground">{result.nearestCollectionPoint}</p>
                </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
