
"use client";

import { StorySegment } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Play, Pause, ArrowRight, Volume2, RefreshCcw } from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface StoryViewProps {
  segment: StorySegment;
  onComplete: () => void;
  phase: 1 | 2 | 3;
  segmentNumber: number;
  totalSegments: number;
}

export function StoryView({ segment, onComplete, phase, segmentNumber, totalSegments }: StoryViewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const words = useMemo(() => segment.content.split(/\s+/), [segment.content]);

  const togglePlayback = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setActiveWordIndex(null);
    } else {
      const utterance = new SpeechSynthesisUtterance(segment.content);
      utterance.lang = "en-US";
      utterance.rate = 0.8; 
      
      utterance.onboundary = (event) => {
        if (event.name === 'word') {
          let charCount = 0;
          for (let i = 0; i < words.length; i++) {
            if (charCount >= event.charIndex) {
              setActiveWordIndex(i);
              break;
            }
            charCount += words[i].length + 1;
          }
        }
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setActiveWordIndex(null);
        setIsFinished(true);
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  const getWordColor = (word: string): string => {
    const cleanWord = word.replace(/[.,!?;:]/g, "").toLowerCase();
    const keyword = segment.keywords.find(k => k.word.toLowerCase() === cleanWord);
    return keyword ? keyword.color : "";
  };

  const phaseLabels = [
    "Paso 1: Escucha con Apoyo Visual",
    "Paso 2: Reto Auditivo",
    "Paso 3: Solo Audio e Imágenes"
  ];

  return (
    <div className="flex flex-col h-full p-4 md:p-10 space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg md:text-xl font-bold font-headline text-primary">
            {phase === 1 ? phaseLabels[0] : phaseLabels[1]}
          </h2>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black">
            Segmento {segmentNumber} de {totalSegments}
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={togglePlayback}
            className={cn(
              "rounded-full gap-2 transition-all flex-1 sm:flex-none",
              isPlaying ? "bg-primary text-white border-primary animate-pulse" : "border-primary text-primary"
            )}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? "Pausar" : "Escuchar"}
          </Button>
        </div>
      </div>

      <div className="relative aspect-video w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-xl ring-2 md:ring-4 ring-slate-50 bg-slate-100">
        <Image 
          src={segment.imageUrl} 
          alt={segment.title} 
          fill 
          className="object-cover transition-transform duration-700"
        />
        
        {/* Subtítulos dinámicos adaptados a móvil */}
        {phase === 1 && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-3 md:p-8 pt-10 md:pt-20">
            <div className="flex flex-wrap justify-center gap-x-1 gap-y-0.5 md:gap-x-2 md:gap-y-1 max-w-[95%] mx-auto">
              {words.map((word, idx) => (
                <span 
                  key={idx} 
                  className={cn(
                    "text-[11px] leading-tight sm:text-xl md:text-2xl lg:text-3xl font-bold transition-all duration-200",
                    activeWordIndex === idx ? "text-yellow-400 scale-110 underline underline-offset-2" : "text-white/90",
                    getWordColor(word)
                  )}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Fase 2 (Auditiva) */}
        {phase !== 1 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
             <div className={cn(
               "bg-white/95 p-4 md:p-6 rounded-full shadow-2xl transition-all",
               isPlaying ? "animate-bounce scale-110" : "scale-100"
             )}>
                <Volume2 className="w-8 h-8 md:w-12 md:h-12 text-primary" />
             </div>
          </div>
        )}
      </div>

      <div className="bg-slate-50 p-4 md:p-6 rounded-2xl border border-dashed border-slate-200 text-center">
         <p className="text-[10px] md:text-sm text-slate-500 italic">
           {phase === 1 && "Fíjate en las palabras clave mientras escuchas. El color te ayuda a memorizarlas."}
           {phase !== 1 && "Ahora cierra los ojos o enfócate en la imagen. ¡Confía en tu oído!"}
         </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
        <Button variant="ghost" className="gap-2 rounded-full w-full sm:w-auto text-xs" onClick={() => {
          window.speechSynthesis.cancel();
          setIsPlaying(false);
          setActiveWordIndex(null);
          togglePlayback();
        }}>
          <RefreshCcw className="w-4 h-4" /> Reiniciar Audio
        </Button>
        
        <Button 
          size="lg" 
          onClick={onComplete} 
          className="bg-primary hover:bg-primary/90 gap-2 px-10 rounded-full h-12 md:h-14 font-bold shadow-lg shadow-primary/20 w-full sm:w-auto text-sm"
        >
          {isFinished ? "Siguiente Paso" : "Saltar Paso"} <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
