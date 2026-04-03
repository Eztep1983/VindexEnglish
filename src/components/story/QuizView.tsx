"use client";

import { Question } from "@/lib/types";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ArrowRight, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizViewProps {
  questions: Question[];
  onComplete: () => void;
}

export function QuizView({ questions, onComplete }: QuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
    const correct = answer.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowFeedback(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-10 space-y-10 items-center justify-center">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold font-headline">Paso 5: Comprensión</h2>
        <p className="text-muted-foreground">Demuestra que entendiste la historia. Pregunta {currentQuestionIndex + 1} de {questions.length}</p>
      </div>

      <div className="w-full max-w-xl space-y-8">
        <h3 className="text-2xl text-center font-medium leading-relaxed">
          {currentQuestion.text === 'Is Alex a new neighbor?' ? '¿Es Alex un vecino nuevo?' : 
           currentQuestion.text === 'What day is it today?' ? '¿Qué día es hoy?' : currentQuestion.text}
        </h3>

        <div className={cn(
          "grid gap-4",
          currentQuestion.type === 'yesno' ? "grid-cols-2" : "grid-cols-1"
        )}>
          {(currentQuestion.type === 'yesno' ? ['Sí', 'No'] : currentQuestion.options || []).map((option) => (
            <Button
              key={option}
              variant="outline"
              size="lg"
              className={cn(
                "h-16 text-lg transition-all rounded-2xl",
                selectedAnswer === option && isCorrect === true && "bg-green-100 border-green-500 text-green-700 hover:bg-green-100",
                selectedAnswer === option && isCorrect === false && "bg-red-100 border-red-500 text-red-700 hover:bg-red-100",
                showFeedback && (option === currentQuestion.correctAnswer || (option === 'Sí' && currentQuestion.correctAnswer === 'Yes') || (option === 'No' && currentQuestion.correctAnswer === 'No')) && "bg-green-50 border-green-300",
                !showFeedback && "hover:border-primary hover:text-primary"
              )}
              onClick={() => handleAnswerSelect(option)}
              disabled={showFeedback}
            >
              {option}
            </Button>
          ))}
        </div>

        {showFeedback && (
          <div className={cn(
            "p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2",
            isCorrect ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          )}>
            {isCorrect ? (
              <CheckCircle2 className="w-6 h-6 shrink-0" />
            ) : (
              <XCircle className="w-6 h-6 shrink-0" />
            )}
            <p className="font-bold">
              {isCorrect ? "¡Excelente! Correcto." : `¡Uy! La respuesta correcta era "${currentQuestion.correctAnswer}".`}
            </p>
          </div>
        )}
      </div>

      <div className="flex justify-end w-full max-w-xl">
        <Button 
          disabled={!showFeedback}
          onClick={nextQuestion}
          size="lg"
          className="bg-primary hover:bg-primary/90 gap-2 px-10 rounded-full h-14"
        >
          {currentQuestionIndex < questions.length - 1 ? "Siguiente Pregunta" : "Ir al Output"} 
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
