"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, Repeat, CheckCircle2, ArrowRight, Mic, Info } from "lucide-react";

interface ShadowingViewProps {
  content: string;
  onComplete: () => void;
}

export function ShadowingView({ content, onComplete }: ShadowingViewProps) {
  const phrases = content.split('.').filter(p => p.trim().length > 0).map(p => p.trim() + '.');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPracticing, setIsPracticing] = useState(false);

  const playPhrase = () => {
    const utterance = new SpeechSynthesisUtterance(phrases[currentIdx]);
    utterance.lang = "en-US";
    utterance.rate = 0.75;
    window.speechSynthesis.speak(utterance);
  };

  const nextPhrase = () => {
    if (currentIdx < phrases.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setIsPracticing(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-10 space-y-10 items-center justify-center">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
          <Repeat className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold font-headline">Paso 4: Pronunciación</h2>
        <p className="text-muted-foreground">Escucha y repite la frase. ¡Enfócate en imitar el ritmo!</p>
      </div>

      <div className="w-full max-w-xl bg-white border border-blue-100 rounded-3xl p-8 space-y-8 text-center shadow-inner">
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-primary/60 uppercase tracking-widest">
            <Info className="w-3 h-3" /> Escucha con atención
          </div>
          <p className="text-3xl font-medium text-slate-800 leading-relaxed italic">
            "{phrases[currentIdx]}"
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Button 
            size="lg" 
            variant="outline" 
            onClick={playPhrase}
            className="rounded-full w-full h-16 text-xl gap-3 border-primary text-primary hover:bg-primary/5"
          >
            <Volume2 className="w-6 h-6" /> Escuchar Frase
          </Button>

          <div className="flex items-center gap-4 w-full">
            <Button 
              size="lg" 
              onClick={() => setIsPracticing(true)}
              className="flex-1 h-16 rounded-full text-xl gap-3 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Mic className="w-6 h-6" /> Estoy Repitiendo
            </Button>
          </div>
        </div>

        {isPracticing && (
          <div className="pt-4 animate-in fade-in slide-in-from-bottom-2 text-green-600 font-bold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> ¡Bien hecho! Intenta imitar la melodía.
          </div>
        )}
      </div>

      <div className="flex justify-between w-full max-w-xl">
        <p className="text-sm text-muted-foreground self-center">Frase {currentIdx + 1} de {phrases.length}</p>
        <Button 
          onClick={nextPhrase}
          size="lg"
          className="bg-primary hover:bg-primary/90 gap-2 px-10 rounded-full h-14"
        >
          {currentIdx < phrases.length - 1 ? "Siguiente Frase" : "Validar Comprensión"} 
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
