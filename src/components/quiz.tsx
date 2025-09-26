"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { questions, type Question } from "@/lib/questions";
import { getSuggestedDifficulty } from "@/app/actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  XCircle,
  BrainCircuit,
  LoaderCircle,
} from "lucide-react";
import type { AdaptiveQuizDifficultyOutput } from "@/ai/flows/adaptive-quiz-difficulty";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type UserAnswer = {
  questionId: number;
  answer: string;
  isCorrect: boolean;
};

export function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [suggestedDifficulty, setSuggestedDifficulty] =
    useState<AdaptiveQuizDifficultyOutput | null>(null);
  const [isLoadingDifficulty, setIsLoadingDifficulty] = useState(false);
  const { toast } = useToast();

  const currentQuestion = useMemo(
    () => questions[currentQuestionIndex],
    [currentQuestionIndex]
  );
  const score = useMemo(
    () => userAnswers.filter((a) => a.isCorrect).length,
    [userAnswers]
  );
  const progress = useMemo(
    () => ((currentQuestionIndex + 1) / questions.length) * 100,
    [currentQuestionIndex]
  );

  const handleNextQuestion = () => {
    if (selectedAnswer === null) {
      toast({
        title: "No answer selected",
        description: "Please choose an option before proceeding.",
        variant: "destructive",
      });
      return;
    }

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    setUserAnswers((prev) => [
      ...prev,
      { questionId: currentQuestion.id, answer: selectedAnswer, isCorrect },
    ]);
    setSelectedAnswer(null);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers([]);
    setIsFinished(false);
    setSuggestedDifficulty(null);
    setIsLoadingDifficulty(false);
  };

  const fetchDifficulty = useCallback(async () => {
    setIsLoadingDifficulty(true);
    const finalScore = userAnswers.filter((a) => a.isCorrect).length;
    const result = await getSuggestedDifficulty({
      score: finalScore,
      totalQuestions: questions.length,
    });
    setSuggestedDifficulty(result);
    setIsLoadingDifficulty(false);
  }, [userAnswers]);

  useEffect(() => {
    if (isFinished) {
      fetchDifficulty();
    }
  }, [isFinished, fetchDifficulty]);

  if (isFinished) {
    return (
      <Card className="w-full animate-in fade-in-50 duration-500">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Quiz Completed!</CardTitle>
          <CardDescription className="text-lg">
            You scored {score} out of {questions.length}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Your Results:</h3>
            {questions.map((q, index) => {
              const userAnswer = userAnswers[index];
              return (
                <div key={q.id} className="text-sm p-3 border rounded-md">
                  <p className="font-medium">{q.question}</p>
                  <div
                    className={cn(
                      "flex items-center gap-2 mt-2",
                      userAnswer.isCorrect
                        ? "text-green-600"
                        : "text-red-600"
                    )}
                  >
                    {userAnswer.isCorrect ? (
                      <CheckCircle2 className="size-4 shrink-0" />
                    ) : (
                      <XCircle className="size-4 shrink-0" />
                    )}
                    <span>Your answer: {userAnswer.answer}</span>
                  </div>
                  {!userAnswer.isCorrect && (
                    <div className="flex items-center gap-2 mt-1 text-blue-600">
                      <CheckCircle2 className="size-4 shrink-0" />
                      <span>Correct answer: {q.correctAnswer}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <Separator />
          <div className="p-4 bg-secondary/50 rounded-lg">
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <BrainCircuit className="text-primary size-5" />
              Next Challenge
            </h3>
            {isLoadingDifficulty ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <LoaderCircle className="animate-spin size-4" />
                <span>Analyzing your performance...</span>
              </div>
            ) : (
              suggestedDifficulty && (
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">Suggested Difficulty:</span>{" "}
                    <span className="font-semibold capitalize text-primary">
                      {suggestedDifficulty.suggestedDifficulty}
                    </span>
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium">Reasoning:</span>{" "}
                    {suggestedDifficulty.reasoning}
                  </p>
                </div>
              )
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleRestart}
            className="w-full"
            variant="default"
            size="lg"
          >
            <RefreshCw />
            Restart Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card key={currentQuestionIndex} className="w-full animate-in fade-in-50 duration-500">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <CardDescription>
            Question {currentQuestionIndex + 1} of {questions.length}
          </CardDescription>
        </div>
        <Progress value={progress} className="h-2" />
        <CardTitle className="pt-4 text-xl font-headline">
          {currentQuestion.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-3">
          {currentQuestion.options.map((option) => (
            <Button
              key={option}
              variant={selectedAnswer === option ? "default" : "outline"}
              className={cn(
                "w-full justify-start h-auto py-3 text-left whitespace-normal",
                selectedAnswer === option && "bg-primary text-primary-foreground",
                selectedAnswer !== null &&
                  option === currentQuestion.correctAnswer &&
                  "bg-green-100 border-green-400 text-green-800 hover:bg-green-200",
                selectedAnswer === option &&
                  option !== currentQuestion.correctAnswer &&
                  "bg-red-100 border-red-400 text-red-800 hover:bg-red-200"
              )}
              onClick={() => setSelectedAnswer(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end mt-2">
        <Button onClick={handleNextQuestion} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          {currentQuestionIndex < questions.length - 1
            ? "Next Question"
            : "Finish Quiz"}
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
}
