"use client";

import { Flashcard } from "@/lib/types";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, Languages, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlashcardViewProps {
  vocabulary: Flashcard[];
  onComplete: () => void;
}

export function FlashcardView({ vocabulary, onComplete }: FlashcardViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const card = vocabulary[currentIndex];

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const nextCard = () => {
    if (currentIndex < vocabulary.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowTranslation(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-10 space-y-10 items-center justify-center animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold font-headline">Fase 4: Flashcards</h2>
        <p className="text-muted-foreground">Repasemos las frases clave. Frase {currentIndex + 1} de {vocabulary.length}</p>
      </div>

      <div className="w-full max-w-lg">
        <div 
          className={cn(
            "relative h-64 w-full rounded-[2.5rem] border-4 border-slate-100 bg-white shadow-xl p-10 flex flex-col items-center justify-center text-center space-y-6 transition-all cursor-pointer group hover:border-primary/20",
            showTranslation ? "bg-primary/5" : ""
          )}
          onClick={() => setShowTranslation(!showTranslation)}
        >
          <div className="absolute top-6 right-8 text-[10px] font-black text-primary/30 uppercase tracking-widest">
            {showTranslation ? "Traducción" : "Original"}
          </div>

          {!showTranslation ? (
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-800">{card.phrase}</h3>
              <Button 
                variant="secondary" 
                size="sm" 
                className="rounded-full gap-2 bg-primary/10 text-primary hover:bg-primary/20"
                onClick={(e) => { e.stopPropagation(); playAudio(card.phrase); }}
              >
                <Volume2 className="w-4 h-4" /> Escuchar frase
              </Button>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <h3 className="text-3xl font-bold text-primary">{card.translation}</h3>
              <div className="text-sm italic text-slate-500 max-w-xs mx-auto">
                "{card.example}"
              </div>
            </div>
          )}

          <div className="absolute bottom-6 flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase">
            <Languages className="w-3 h-3" /> Toca para girar la tarjeta
          </div>
        </div>
      </div>

      <div className="flex justify-center w-full">
        <Button 
          onClick={nextCard}
          size="lg"
          className="bg-primary hover:bg-primary/90 gap-2 px-12 rounded-full h-14 font-bold shadow-xl shadow-primary/20"
        >
          {currentIndex < vocabulary.length - 1 ? "Siguiente Frase" : "¡Ir al Examen Final!"} 
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
