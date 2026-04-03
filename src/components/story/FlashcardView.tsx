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
    utterance.rate = 0.9;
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
    <div className="flex flex-col h-full p-6 md:p-10 space-y-10 items-center justify-center">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold font-headline">Paso 3: Memoria</h2>
        <p className="text-muted-foreground">Memoriza estas palabras clave de la historia. Palabra {currentIndex + 1} de {vocabulary.length}</p>
      </div>

      <div className="w-full max-w-sm">
        <div 
          className={cn(
            "relative h-80 w-full rounded-3xl border-2 border-dashed border-blue-200 bg-white shadow-lg p-8 flex flex-col items-center justify-center text-center space-y-6 transition-all cursor-pointer group hover:border-primary",
            showTranslation ? "bg-green-50/30 border-green-200" : ""
          )}
          onClick={() => setShowTranslation(!showTranslation)}
        >
          <div className="absolute top-4 right-4 text-xs font-bold text-primary/40 uppercase tracking-widest">
            {showTranslation ? "Español" : "Inglés"}
          </div>

          {!showTranslation ? (
            <div className="space-y-4">
              <h3 className="text-4xl font-bold text-primary">{card.word}</h3>
              <Button 
                variant="secondary" 
                size="sm" 
                className="rounded-full gap-2"
                onClick={(e) => { e.stopPropagation(); playAudio(card.word); }}
              >
                <Volume2 className="w-4 h-4" /> Escuchar
              </Button>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
              <h3 className="text-4xl font-bold text-accent">{card.translation}</h3>
              <div className="text-sm italic text-muted-foreground border-t pt-4">
                "{card.example}"
              </div>
            </div>
          )}

          <div className="absolute bottom-6 flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase">
            <Languages className="w-3 h-3" /> Toca para ver traducción
          </div>
        </div>
      </div>

      <div className="flex justify-end w-full max-w-sm">
        <Button 
          onClick={nextCard}
          size="lg"
          className="bg-primary hover:bg-primary/90 gap-2 px-10 rounded-full h-14"
        >
          {currentIndex < vocabulary.length - 1 ? "Siguiente Palabra" : "¡Listo para Practicar!"} 
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
