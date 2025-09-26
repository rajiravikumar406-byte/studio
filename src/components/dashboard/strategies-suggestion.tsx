"use client";

import { useState } from 'react';
import { Lightbulb, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { ArousalEntry } from '@/lib/types';
import { getAiSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface StrategiesSuggestionProps {
  arousalHistory: ArousalEntry[];
}

interface Suggestions {
  analysis: string;
  strategies: string;
}

export function StrategiesSuggestion({ arousalHistory }: StrategiesSuggestionProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestions | null>(null);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setSuggestions(null);
    const result = await getAiSuggestions(arousalHistory);
    setIsLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: result.error,
      });
    } else if (result.analysis && result.strategies) {
      setSuggestions({
        analysis: result.analysis,
        strategies: result.strategies,
      });
      toast({
        title: "Insights Generated",
        description: "Your analysis and coping strategies are ready.",
      })
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Insights</CardTitle>
        <CardDescription>
          Analyze your arousal history to uncover patterns and receive personalized coping strategies.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGetSuggestions} disabled={isLoading || arousalHistory.length < 3} className="w-full md:w-auto">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Lightbulb className="mr-2 h-4 w-4" />
              Get AI Suggestions
            </>
          )}
        </Button>
        {suggestions && (
          <div className="pt-4">
            <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">Potential Trigger Analysis</AccordionTrigger>
                <AccordionContent>
                  <div className="whitespace-pre-wrap text-sm font-sans p-2 rounded-md bg-muted/50">
                    {suggestions.analysis}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">Suggested Coping Strategies</AccordionTrigger>
                <AccordionContent>
                  <div className="whitespace-pre-wrap text-sm font-sans p-2 rounded-md bg-muted/50">
                    {suggestions.strategies}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
