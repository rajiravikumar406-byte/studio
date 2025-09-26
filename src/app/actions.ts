"use server";

import { analyzeArousalTriggers } from '@/ai/flows/analyze-arousal-triggers';
import { suggestCopingStrategies } from '@/ai/flows/suggest-coping-strategies';
import type { ArousalEntry } from '@/lib/types';

export async function getAiSuggestions(arousalHistory: ArousalEntry[]) {
  if (arousalHistory.length < 3) {
    return { error: "Not enough data for analysis. Please add at least 3 entries to get AI suggestions." };
  }

  try {
    const arousalDataForAI = JSON.stringify(
      arousalHistory.map(e => ({ level: e.level, timestamp: e.timestamp, notes: e.notes }))
    );

    const analysisResult = await analyzeArousalTriggers({
      arousalData: arousalDataForAI,
      userDescription: "A user tracking their emotional arousal levels."
    });

    if (!analysisResult || !analysisResult.analysis) {
        throw new Error("Analysis from AI was empty.");
    }
    
    const strategiesResult = await suggestCopingStrategies({
      arousalHistory: arousalDataForAI,
      identifiedTriggers: analysisResult.analysis,
    });
    
    if (!strategiesResult || !strategiesResult.suggestedStrategies) {
        throw new Error("Coping strategies from AI were empty.");
    }

    return {
      analysis: analysisResult.analysis,
      strategies: strategiesResult.suggestedStrategies,
    };
  } catch (e) {
    console.error("AI suggestion error:", e);
    return { error: "An error occurred while getting AI suggestions. Please try again later." };
  }
}
