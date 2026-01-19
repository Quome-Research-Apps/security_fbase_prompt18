'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CheckCircle, Loader2, MapPin, MessageSquare, Image as ImageIcon } from 'lucide-react';

import { handleReportIssue } from '@/app/(app)/report/actions';
import { Button } from '@/components/ui/button';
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const formSchema = z.object({
  description: z.string().min(10, 'Please provide a detailed description.').max(500),
  location: z.string().min(5, 'Please provide a specific location or address.').max(100),
  photo: z.any().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const initialState = {
  message: '',
  department: '',
  reason: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        'Submit Report'
      )}
    </Button>
  );
}

export function ReportIssueForm() {
  const [state, formAction] = useFormState(handleReportIssue, initialState);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
      location: '',
      photo: undefined,
    },
  });

  useEffect(() => {
    if (state.message) {
      setIsDialogOpen(true);
      form.reset();
    }
    if(state.error) {
      setIsDialogOpen(false);
    }
  }, [state, form]);

  return (
    <>
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Report a Civic Issue</CardTitle>
          <CardDescription>
            Help improve our city. Fill out the form below to report a problem.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form action={formAction} className="space-y-6">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><MessageSquare className="h-4 w-4" /> Issue Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., There's a large pothole in the middle of the road..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 123 Main St, near the library" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="photo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><ImageIcon className="h-4 w-4" /> Add a Photo (Optional)</FormLabel>
                    <FormControl>
                      <Input type="file" accept="image/*" onChange={(e) => field.onChange(e.target.files?.[0])} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {state.error && (
                <Alert variant="destructive">
                  <AlertTitle>Submission Failed</AlertTitle>
                  <AlertDescription>{state.error}</AlertDescription>
                </Alert>
              )}
              <SubmitButton />
            </form>
          </Form>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline">
              <CheckCircle className="h-6 w-6 text-accent" />
              Report Submitted Successfully!
            </DialogTitle>
            <DialogDescription className="pt-4">
              <p>{state.message}</p>
              <div className="mt-4 rounded-md border bg-muted/50 p-4">
                <h4 className="font-semibold">AI Routing Details:</h4>
                <p className="text-sm">
                  <strong>Department:</strong> {state.department}
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Reason:</strong> {state.reason}
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
