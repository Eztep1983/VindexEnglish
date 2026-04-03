"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Mic, Send, Sparkles, CheckCircle2 } from "lucide-react";

interface OutputViewProps {
  segmentId: string;
  onComplete: () => void;
}

export function OutputView({ segmentId, onComplete }: OutputViewProps) {
  const [text, setText] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleEvaluate = () => {
    if (text.length < 10) return;
    setIsEvaluating(true);
    // Mock AI feedback
    setTimeout(() => {
      setIsEvaluating(false);
      setFeedback("¡Excelente esfuerzo! Has usado el vocabulario aprendido correctamente. Recuerda que 'neighbor' se escribe con 'u' en inglés británico, pero tu uso es perfecto para el contexto.");
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-10 space-y-8 items-center justify-center">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-pink-600">
          <Mic className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold font-headline">Paso 6: Output y Expresión</h2>
        <p className="text-muted-foreground">Escribe o graba un resumen de lo aprendido con tus propias palabras.</p>
      </div>

      <div className="w-full max-w-xl space-y-6">
        <div className="relative">
          <Textarea 
            placeholder="Escribe aquí en inglés..."
            className="min-h-[150px] p-6 text-lg rounded-2xl border-blue-100"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">
            {text.length} caracteres (mínimo 10)
          </div>
        </div>

        {!feedback ? (
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              className="flex-1 h-14 rounded-full gap-2 border-primary text-primary"
            >
              <Mic className="w-5 h-5" /> Grabar Voz
            </Button>
            <Button 
              className="flex-1 h-14 rounded-full gap-2 bg-primary"
              disabled={text.length < 10 || isEvaluating}
              onClick={handleEvaluate}
            >
              {isEvaluating ? (
                <>Evaluando...</>
              ) : (
                <><Send className="w-5 h-5" /> Enviar Resumen</>
              )}
            </Button>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-100 p-6 rounded-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-2 text-green-700 font-bold">
              <Sparkles className="w-5 h-5" /> Feedback de la IA
            </div>
            <p className="text-slate-700 italic leading-relaxed">
              {feedback}
            </p>
            <Button 
              onClick={onComplete}
              className="w-full bg-green-600 hover:bg-green-700 gap-2"
            >
              <CheckCircle2 className="w-4 h-4" /> Continuar Avanzando
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
