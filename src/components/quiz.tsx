
"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { questionSets, type Question } from "@/lib/questions";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  XCircle,
  BrainCircuit,
  LoaderCircle,
  Home,
} from "lucide-react";
import type { AdaptiveQuizDifficultyOutput } from "@/ai/flows/adaptive-quiz-difficulty";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { CorrectAnswerAnimation } from "./correct-answer-animation";

type UserAnswer = {
  questionId: number;
  answer: string;
  isCorrect: boolean;
};

export function Quiz() {
  const [selectedSetId, setSelectedSetId] = useState(questionSets[0].id);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>(
    questionSets[0].questions
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [suggestedDifficulty, setSuggestedDifficulty] =
    useState<AdaptiveQuizDifficultyOutput | null>(null);
  const [isLoadingDifficulty, setIsLoadingDifficulty] = useState(false);
  const [showCorrectAnimation, setShowCorrectAnimation] = useState(false);
  const { toast } = useToast();

  const currentQuestion = useMemo(
    () => activeQuestions[currentQuestionIndex],
    [activeQuestions, currentQuestionIndex]
  );
  const score = useMemo(
    () => userAnswers.filter((a) => a.isCorrect).length,
    [userAnswers]
  );
  const progress = useMemo(
    () => ((currentQuestionIndex + 1) / activeQuestions.length) * 100,
    [currentQuestionIndex, activeQuestions.length]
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
    let animationDelay = 500;

    if (isCorrect) {
      setShowCorrectAnimation(true);
      animationDelay = 2000;
      setTimeout(() => setShowCorrectAnimation(false), animationDelay);
    } else {
      toast({
        title: (
          <div className="flex items-center gap-2">
            <XCircle className="text-red-500" />
            <span className="font-bold">Incorrect</span>
          </div>
        ) as any,
        description: `The correct answer was: ${currentQuestion.correctAnswer}`,
        variant: "destructive",
        duration: 2000,
      });
    }
    
    setUserAnswers((prev) => [
      ...prev,
      { questionId: currentQuestion.id, answer: selectedAnswer, isCorrect },
    ]);
    setSelectedAnswer(null);

    setTimeout(() => {
        if (currentQuestionIndex < activeQuestions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
        } else {
            setIsFinished(true);
        }
    }, isCorrect ? animationDelay : 500);
  };

  const resetQuizState = useCallback((keepWrongAnswers = false) => {
    if (keepWrongAnswers) {
      const wrongAnswers = userAnswers.filter(ua => !ua.isCorrect);
      const wrongQuestionIds = new Set(wrongAnswers.map(wa => wa.questionId));
      const allQuestionsFromAllSets = questionSets.flatMap(set => set.questions);
      const questionsToReattend = allQuestionsFromAllSets.filter(q => wrongQuestionIds.has(q.id));

      if (questionsToReattend.length > 0) {
        setActiveQuestions(questionsToReattend);
      } else {
         toast({
          title: "No incorrect answers!",
          description: "You answered all questions correctly.",
        });
        return false;
      }
    }

    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers([]);
    setIsFinished(false);
    setSuggestedDifficulty(null);
    setIsLoadingDifficulty(false);
    return true;
  }, [userAnswers, toast]);

  const handleStartQuiz = () => {
    resetQuizState();
    const selectedSet = questionSets.find((set) => set.id === selectedSetId);
    if (selectedSet) {
      setActiveQuestions(selectedSet.questions);
    }
    setIsStarted(true);
  };
  
  const handleReattendWrong = () => {
    if(resetQuizState(true)) {
      setIsStarted(true);
    }
  };

  const handleRestart = () => {
    resetQuizState();
    setIsStarted(false);
  };

  const fetchDifficulty = useCallback(async () => {
    if (userAnswers.length === 0) return;
    setIsLoadingDifficulty(true);
    const finalScore = userAnswers.filter((a) => a.isCorrect).length;
    const result = await getSuggestedDifficulty({
      score: finalScore,
      totalQuestions: activeQuestions.length,
    });
    setSuggestedDifficulty(result);
    setIsLoadingDifficulty(false);
  }, [userAnswers, activeQuestions.length]);

  useEffect(() => {
    if (isFinished) {
      fetchDifficulty();
    }
  }, [isFinished, fetchDifficulty]);
  
  const chartData = useMemo(() => {
    if (!isFinished) return [];
    const correct = score;
    const incorrect = activeQuestions.length - score;
    return [
      { name: 'Correct', value: correct, color: '#22C55E' },
      { name: 'Incorrect', value: incorrect, color: '#EF4444' },
    ];
  }, [isFinished, score, activeQuestions.length]);


  if (!isStarted) {
    return (
       <Card className="w-full animate-in fade-in-50 duration-500">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Select a Question Set</CardTitle>
          <CardDescription>
            Choose a set of questions to begin your quiz.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedSetId} onValueChange={setSelectedSetId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a set" />
            </SelectTrigger>
            <SelectContent>
              {questionSets.map((set) => (
                <SelectItem key={set.id} value={set.id}>
                  {set.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
        <CardFooter>
          <Button onClick={handleStartQuiz} className="w-full" size="lg">
            Start Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }


  if (isFinished) {
    const wrongAnswersExist = score < activeQuestions.length;
    return (
      <Card className="w-full animate-in fade-in-50 duration-500">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Quiz Completed!</CardTitle>
          <CardDescription className="text-lg">
            You scored {score} out of {activeQuestions.length}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                          {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value} questions`} />
                  </PieChart>
              </ResponsiveContainer>
          </div>
          <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
            <h3 className="font-semibold text-lg">Your Results:</h3>
            {activeQuestions.map((q) => {
              const userAnswer = userAnswers.find(a => a.questionId === q.id);
              if (!userAnswer) return null;
              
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
        <CardFooter className="flex-col sm:flex-row gap-2">
           <Button
            onClick={handleReattendWrong}
            className="w-full"
            variant="outline"
            size="lg"
            disabled={!wrongAnswersExist}
          >
            <RefreshCw />
            Re-attend Wrong Answers
          </Button>
          <Button
            onClick={handleRestart}
            className="w-full"
            variant="default"
            size="lg"
          >
            <Home />
            Back to Home
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <>
      {showCorrectAnimation && <CorrectAnswerAnimation />}
      <Card key={currentQuestion.id} className="w-full animate-in fade-in-50 duration-500">
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <CardDescription>
              Question {currentQuestionIndex + 1} of {activeQuestions.length}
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
                  selectedAnswer === option && "bg-primary text-primary-foreground"
                )}
                onClick={() => setSelectedAnswer(option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between mt-2">
           <Button
            onClick={handleRestart}
            variant="outline"
            size="lg"
          >
            <Home />
            Back to Home
          </Button>
          <Button onClick={handleNextQuestion} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            {currentQuestionIndex < activeQuestions.length - 1
              ? "Next Question"
              : "Finish Quiz"}
            <ArrowRight />
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}
