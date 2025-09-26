'use server';

/**
 * @fileOverview Adjusts the difficulty of quiz questions based on the user's performance using GenAI.
 *
 * - adaptiveQuizDifficulty - A function that adjusts the quiz difficulty based on user performance.
 * - AdaptiveQuizDifficultyInput - The input type for the adaptiveQuizDifficulty function.
 * - AdaptiveQuizDifficultyOutput - The return type for the adaptiveQuizDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveQuizDifficultyInputSchema = z.object({
  userScore: z
    .number()
    .describe('The user\'s current score in the quiz.'),
  currentDifficulty: z
    .string()
    .describe('The current difficulty level of the quiz (e.g., easy, medium, hard).'),
  questionTopic: z
    .string()
    .describe('The topic of the quiz questions (e.g., history, science, math).'),
});
export type AdaptiveQuizDifficultyInput = z.infer<typeof AdaptiveQuizDifficultyInputSchema>;

const AdaptiveQuizDifficultyOutputSchema = z.object({
  suggestedDifficulty: z
    .string()
    .describe('The suggested difficulty level for the next question (e.g., easy, medium, hard).'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested difficulty level adjustment.'),
});
export type AdaptiveQuizDifficultyOutput = z.infer<typeof AdaptiveQuizDifficultyOutputSchema>;

export async function adaptiveQuizDifficulty(input: AdaptiveQuizDifficultyInput): Promise<AdaptiveQuizDifficultyOutput> {
  return adaptiveQuizDifficultyFlow(input);
}

const adaptiveQuizDifficultyPrompt = ai.definePrompt({
  name: 'adaptiveQuizDifficultyPrompt',
  input: {schema: AdaptiveQuizDifficultyInputSchema},
  output: {schema: AdaptiveQuizDifficultyOutputSchema},
  prompt: `You are an AI quiz master who adjusts the difficulty of questions based on the user's performance.

  Given the user's current score, the current difficulty level, and the question topic, determine the appropriate difficulty level for the next question.

  Consider the following:
  - If the user's score is high (e.g., above 80%), increase the difficulty.
  - If the user's score is low (e.g., below 40%), decrease the difficulty.
  - Otherwise, maintain the current difficulty.

  Current Score: {{{userScore}}}
  Current Difficulty: {{{currentDifficulty}}}
  Question Topic: {{{questionTopic}}}

  Respond with the suggested difficulty level and the reasoning behind your suggestion.

  Ensure the suggested difficulty is one of: easy, medium, or hard.`,
});

const adaptiveQuizDifficultyFlow = ai.defineFlow(
  {
    name: 'adaptiveQuizDifficultyFlow',
    inputSchema: AdaptiveQuizDifficultyInputSchema,
    outputSchema: AdaptiveQuizDifficultyOutputSchema,
  },
  async input => {
    const {output} = await adaptiveQuizDifficultyPrompt(input);
    return output!;
  }
);
