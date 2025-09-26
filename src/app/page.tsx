"use client";

import * as React from 'react';
import type { ArousalEntry } from '@/lib/types';
import { ArousalIndicator } from '@/components/dashboard/arousal-indicator';
import { GsrInputForm } from '@/components/dashboard/gsr-input-form';
import { ArousalLog } from '@/components/dashboard/arousal-log';
import { StrategiesSuggestion } from '@/components/dashboard/strategies-suggestion';

const initialArousalData: ArousalEntry[] = [
  { id: '3', level: 7, timestamp: new Date(Date.now() - 3600000 * 3), notes: 'Team meeting presentation.' },
  { id: '2', level: 3, timestamp: new Date(Date.now() - 3600000 * 6), notes: 'Relaxing with music.' },
  { id: '1', level: 8, timestamp: new Date(Date.now() - 3600000 * 24), notes: 'Unexpected traffic jam.' },
];

export default function Home() {
  const [arousalLog, setArousalLog] = React.useState<ArousalEntry[]>(initialArousalData);

  const addArousalEntry = (entry: Omit<ArousalEntry, 'id' | 'timestamp'>) => {
    const newEntry: ArousalEntry = {
      ...entry,
      id: new Date().toISOString(),
      timestamp: new Date(),
    };
    setArousalLog(prevLog => [newEntry, ...prevLog]);
  };

  const latestEntry = arousalLog.length > 0 ? arousalLog[0] : null;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-8">
          <ArousalIndicator latestEntry={latestEntry} />
          <GsrInputForm addArousalEntry={addArousalEntry} />
        </div>
        <div className="lg:col-span-2">
          <ArousalLog log={arousalLog} />
        </div>
      </div>
      <div className="mt-8">
        <StrategiesSuggestion arousalHistory={arousalLog} />
      </div>
    </div>
  );
}
