
"use client";

import { Question } from "@/lib/types";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle, ArrowRight, HelpCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizViewProps {
  questions: Question[];
  onComplete: () => void;
}

export function QuizView({ questions, onComplete }: QuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userInput, setUserInput] = useState("");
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

  const handleTextSubmit = () => {
    if (showFeedback || !userInput.trim()) return;
    const correct = userInput.trim().toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setUserInput("");
      setIsCorrect(null);
      setShowFeedback(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-10 space-y-10 items-center justify-center animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold font-headline">Paso 5: Comprensión</h2>
        <p className="text-muted-foreground">Demuestra lo que has aprendido. Pregunta {currentQuestionIndex + 1} de {questions.length}</p>
      </div>

      <div className="w-full max-w-xl space-y-8">
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-inner">
           <h3 className="text-2xl text-center font-bold leading-relaxed text-slate-800">
            {currentQuestion.text}
          </h3>
        </div>

        {/* Tipo: YES / NO */}
        {currentQuestion.type === 'yesno' && (
          <div className="grid grid-cols-2 gap-4">
            {['Yes', 'No'].map((option) => (
              <Button
                key={option}
                variant="outline"
                size="lg"
                className={cn(
                  "h-20 text-xl font-bold transition-all rounded-2xl border-2",
                  selectedAnswer === option && isCorrect === true && "bg-green-100 border-green-500 text-green-700 hover:bg-green-100",
                  selectedAnswer === option && isCorrect === false && "bg-red-100 border-red-500 text-red-700 hover:bg-red-100",
                  showFeedback && option === currentQuestion.correctAnswer && "bg-green-50 border-green-300",
                  !showFeedback && "hover:border-primary hover:text-primary hover:bg-primary/5"
                )}
                onClick={() => handleAnswerSelect(option)}
                disabled={showFeedback}
              >
                {option === 'Yes' ? 'Sí (Yes)' : 'No'}
              </Button>
            ))}
          </div>
        )}

        {/* Tipo: FILL IN THE BLANK (ESCRITURA) */}
        {currentQuestion.type === 'fillblank' && (
          <div className="space-y-4">
            <div className="relative">
              <Input 
                placeholder="Escribe tu respuesta aquí..."
                className={cn(
                  "h-16 text-xl px-6 rounded-2xl border-2 transition-all",
                  showFeedback && isCorrect === true && "bg-green-50 border-green-500 text-green-700",
                  showFeedback && isCorrect === false && "bg-red-50 border-red-500 text-red-700"
                )}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                disabled={showFeedback}
                onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit()}
              />
              {!showFeedback && (
                <Button 
                  size="icon" 
                  className="absolute right-2 top-2 h-12 w-12 rounded-xl bg-primary"
                  onClick={handleTextSubmit}
                >
                  <Send className="w-5 h-5" />
                </Button>
              )}
            </div>
            {showFeedback && !isCorrect && (
              <p className="text-center text-sm font-bold text-red-600">
                Respuesta correcta: <span className="underline">{currentQuestion.correctAnswer}</span>
              </p>
            )}
          </div>
        )}

        {/* Tipo: MCQ */}
        {currentQuestion.type === 'mcq' && (
          <div className="grid gap-3">
            {(currentQuestion.options || []).map((option) => (
              <Button
                key={option}
                variant="outline"
                size="lg"
                className={cn(
                  "h-16 text-lg transition-all rounded-2xl border-2 justify-start px-6",
                  selectedAnswer === option && isCorrect === true && "bg-green-100 border-green-500 text-green-700",
                  selectedAnswer === option && isCorrect === false && "bg-red-100 border-red-500 text-red-700",
                  showFeedback && option === currentQuestion.correctAnswer && "bg-green-50 border-green-300",
                  !showFeedback && "hover:border-primary hover:text-primary hover:bg-primary/5"
                )}
                onClick={() => handleAnswerSelect(option)}
                disabled={showFeedback}
              >
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center text-xs",
                  selectedAnswer === option ? "border-current" : "border-slate-300"
                )}>
                  {selectedAnswer === option ? "✓" : ""}
                </div>
                {option}
              </Button>
            ))}
          </div>
        )}

        {showFeedback && (
          <div className={cn(
            "p-6 rounded-2xl flex items-center gap-4 animate-in zoom-in-95 duration-300",
            isCorrect ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"
          )}>
            {isCorrect ? (
              <CheckCircle2 className="w-8 h-8 shrink-0" />
            ) : (
              <XCircle className="w-8 h-8 shrink-0" />
            )}
            <div>
              <p className="font-black text-lg">
                {isCorrect ? "¡Perfecto!" : "¡Casi!"}
              </p>
              <p className="text-sm opacity-90">
                {isCorrect ? "Entendiste muy bien este punto." : `La respuesta era: ${currentQuestion.correctAnswer}`}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center w-full max-w-xl pt-4">
        <Button 
          disabled={!showFeedback}
          onClick={nextQuestion}
          size="lg"
          className="bg-primary hover:bg-primary/90 gap-2 px-12 rounded-full h-14 font-bold shadow-xl shadow-primary/20"
        >
          {currentQuestionIndex < questions.length - 1 ? "Siguiente Pregunta" : "Finalizar Segmento"} 
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
