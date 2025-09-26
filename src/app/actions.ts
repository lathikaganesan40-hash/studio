'use server';

import { adaptiveQuizDifficulty } from '@/ai/flows/adaptive-quiz-difficulty';
import type { AdaptiveQuizDifficultyOutput } from '@/ai/flows/adaptive-quiz-difficulty';

export async function getSuggestedDifficulty({
  score,
  totalQuestions,
}: {
  score: number;
  totalQuestions: number;
}): Promise<AdaptiveQuizDifficultyOutput> {
  const userScore = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
  
  const input = {
    userScore: userScore,
    currentDifficulty: 'medium', // Assume the completed quiz was medium difficulty
    questionTopic: 'TNPSC General Knowledge',
  };

  try {
    const result = await adaptiveQuizDifficulty(input);
    return result;
  } catch (error) {
    console.error('Error getting suggested difficulty:', error);
    return {
      suggestedDifficulty: 'medium',
      reasoning: 'Could not determine difficulty due to an error. Defaulting to medium.',
    };
  }
}
