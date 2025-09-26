"use client";

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { ArousalEntry } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ArousalIndicatorProps {
  latestEntry: ArousalEntry | null;
}

export function ArousalIndicator({ latestEntry }: ArousalIndicatorProps) {
  const level = latestEntry?.level ?? 0;
  let label = 'Calm';

  if (level > 4 && level <= 7) {
    label = 'Elevated';
  } else if (level > 7) {
    label = 'High';
  }

  const [timeString, setTimeString] = React.useState('No data yet');

  React.useEffect(() => {
    if (latestEntry) {
      setTimeString(latestEntry.timestamp.toLocaleTimeString());
    }
  }, [latestEntry]);

  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle>Current Arousal Level</CardTitle>
        <CardDescription>{timeString}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4 pb-6">
        <div className="relative h-48 w-48">
          <svg className="h-full w-full" viewBox="0 0 100 100">
            <circle
              className="stroke-current text-gray-200 dark:text-gray-700"
              strokeWidth="10"
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
            ></circle>
            <circle
              className={cn(
                "stroke-current transition-all duration-500",
                level > 7 ? "text-primary/70" : level > 4 ? "text-primary/80" : "text-primary"
              )}
              strokeWidth="10"
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              strokeDasharray="251.2"
              strokeDashoffset={`calc(251.2 - (251.2 * ${level * 10}) / 100)`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            ></circle>
            <text x="50" y="50" textAnchor="middle" dy=".3em" className="text-5xl font-bold fill-current text-foreground">
              {level}
            </text>
          </svg>
        </div>
        <p className="text-2xl font-semibold text-primary">{label}</p>
      </CardContent>
    </Card>
  );
}
