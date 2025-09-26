"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { ArousalEntry } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  level: z.coerce.number().min(0, "Must be non-negative").max(10, "Must be 10 or less"),
  notes: z.string().max(280, "Notes must be 280 characters or less.").optional(),
});

interface GsrInputFormProps {
  addArousalEntry: (entry: Omit<ArousalEntry, 'id' | 'timestamp'>) => void;
}

export function GsrInputForm({ addArousalEntry }: GsrInputFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      level: 0,
      notes: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addArousalEntry(values);
    toast({
      title: "Entry Added",
      description: `Arousal level ${values.level} has been logged.`,
    })
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log New Entry</CardTitle>
        <CardDescription>Record your current arousal state.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Arousal Level (0-10)</FormLabel>
                  <FormControl>
                    <Input type="number" min="0" max="10" step="1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="What was happening at this time?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Add Entry</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
