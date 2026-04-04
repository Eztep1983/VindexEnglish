"use client";

import { StorySegment, Keyword } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Play, Pause, ArrowRight, Volume2, Info, RefreshCcw } from "lucide-react";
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

  // Split content into words for individual highlighting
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
          // Find which word index we are at based on charIndex
          let charCount = 0;
          for (let i = 0; i < words.length; i++) {
            if (charCount >= event.charIndex) {
              setActiveWordIndex(i);
              break;
            }
            charCount += words[i].length + 1; // +1 for space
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
    if (phase !== 2) return "";
    const cleanWord = word.replace(/[.,!?;:]/g, "").toLowerCase();
    const keyword = segment.keywords.find(k => k.word.toLowerCase() === cleanWord);
    return keyword ? keyword.color : "";
  };

  const phaseLabels = [
    "Fase 1: Historia con Imágenes y Subtítulos",
    "Fase 2: Historia con Subtítulos Coloreados",
    "Fase 3: Solo Audio e Imágenes"
  ];

  return (
    <div className="flex flex-col h-full p-6 md:p-10 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-headline text-primary">{phaseLabels[phase - 1]}</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-black">Segmento {segmentNumber} de {totalSegments}</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={togglePlayback}
            className={cn(
              "rounded-full gap-2 transition-all",
              isPlaying ? "bg-primary text-white border-primary animate-pulse" : "border-primary text-primary"
            )}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? "Pausar" : "Escuchar"}
          </Button>
        </div>
      </div>

      <div className="relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl group ring-4 ring-slate-50">
        <Image 
          src={segment.imageUrl} 
          alt={segment.title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Overlay para Fase 1 y 2 */}
        {phase !== 3 && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 pt-20">
            <div className="flex flex-wrap justify-center gap-x-2 gap-y-1">
              {words.map((word, idx) => (
                <span 
                  key={idx} 
                  className={cn(
                    "text-2xl md:text-3xl font-bold transition-all duration-200",
                    activeWordIndex === idx ? "text-yellow-400 scale-110 underline underline-offset-8" : "text-white",
                    getWordColor(word)
                  )}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Overlay para Fase 3 (Solo Audio) */}
        {phase === 3 && isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[2px]">
             <div className="bg-white/90 p-6 rounded-full shadow-2xl animate-bounce">
                <Volume2 className="w-12 h-12 text-primary" />
             </div>
          </div>
        )}
      </div>

      <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-200 text-center">
         <p className="text-sm text-slate-500 italic">
           {phase === 1 && "Fíjate en el texto mientras escuchas la pronunciación clara."}
           {phase === 2 && "Las palabras en color son claves para entender esta historia."}
           {phase === 3 && "¡Cierra los ojos e intenta visualizar la escena solo con el audio!"}
         </p>
      </div>

      <div className="flex justify-between items-center pt-4">
        <Button variant="ghost" className="gap-2 rounded-full" onClick={() => {
          window.speechSynthesis.cancel();
          setIsPlaying(false);
          setActiveWordIndex(null);
          togglePlayback();
        }}>
          <RefreshCcw className="w-4 h-4" /> Repetir Fase
        </Button>
        
        <Button 
          size="lg" 
          onClick={onComplete} 
          className="bg-primary hover:bg-primary/90 gap-2 px-10 rounded-full h-14 font-bold shadow-lg shadow-primary/20"
        >
          {isFinished ? "Continuar" : "Saltar Fase"} <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
