// src/ai/flows/suggest-coping-strategies.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting personalized coping strategies based on a user's arousal history and identified triggers.
 *
 * - suggestCopingStrategies - The main function to trigger the flow.
 * - SuggestCopingStrategiesInput - The input type for the suggestCopingStrategies function.
 * - SuggestCopingStrategiesOutput - The output type for the suggestCopingStrategies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCopingStrategiesInputSchema = z.object({
  arousalHistory: z
    .string()
    .describe(
      'A summary of the user\'s arousal history, including dates, times, and arousal levels.'
    ),
  identifiedTriggers: z
    .string()
    .describe(
      'A list of identified triggers that seem to correlate with increased arousal levels.'
    ),
});

export type SuggestCopingStrategiesInput = z.infer<
  typeof SuggestCopingStrategiesInputSchema
>;

const SuggestCopingStrategiesOutputSchema = z.object({
  suggestedStrategies: z
    .string()
    .describe(
      'A list of personalized coping strategies tailored to the user\'s arousal history and triggers.'
    ),
});

export type SuggestCopingStrategiesOutput = z.infer<
  typeof SuggestCopingStrategiesOutputSchema
>;

export async function suggestCopingStrategies(
  input: SuggestCopingStrategiesInput
): Promise<SuggestCopingStrategiesOutput> {
  return suggestCopingStrategiesFlow(input);
}

const suggestCopingStrategiesPrompt = ai.definePrompt({
  name: 'suggestCopingStrategiesPrompt',
  input: {schema: SuggestCopingStrategiesInputSchema},
  output: {schema: SuggestCopingStrategiesOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized coping strategies to users based on their arousal history and identified triggers.

  Given the following arousal history:
  {{arousalHistory}}

  And the following identified triggers:
  {{identifiedTriggers}}

  Suggest a list of coping strategies that the user can use to manage their emotional state in real-time. Consider strategies that address the identified triggers and help the user regulate their arousal levels. Be specific and practical in your suggestions.
  `,
});

const suggestCopingStrategiesFlow = ai.defineFlow(
  {
    name: 'suggestCopingStrategiesFlow',
    inputSchema: SuggestCopingStrategiesInputSchema,
    outputSchema: SuggestCopingStrategiesOutputSchema,
  },
  async input => {
    const {output} = await suggestCopingStrategiesPrompt(input);
    return output!;
  }
);
