"use client";

import { StorySegment } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Play, Pause, ArrowRight, Volume2, Info } from "lucide-react";
import { useState, useRef } from "react";
import Image from "next/image";

interface StoryViewProps {
  segment: StorySegment;
  onComplete: () => void;
  segmentNumber: number;
  totalSegments: number;
}

export function StoryView({ segment, onComplete, segmentNumber, totalSegments }: StoryViewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const togglePlayback = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(segment.content);
      utterance.lang = "en-US";
      utterance.rate = 0.8; 
      utterance.onend = () => {
        setIsPlaying(false);
        setIsFinished(true);
      };
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-10 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-headline">{segment.title}</h2>
          <p className="text-sm text-muted-foreground">Paso 2: Input - Parte {segmentNumber} de {totalSegments}</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={togglePlayback}
            className={isPlaying ? "bg-accent/20 border-accent animate-pulse" : "border-primary text-primary"}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-md group">
        <Image 
          src={segment.imageUrl} 
          alt={segment.title} 
          fill 
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <Play className="w-16 h-16 text-white drop-shadow-lg" />
        </div>
      </div>

      <div className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100 flex-1 space-y-4">
        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
          <Info className="w-4 h-4" /> Lee y escucha con atención
        </div>
        <p className="text-2xl leading-relaxed text-slate-800 font-medium italic">
          "{segment.content}"
        </p>
      </div>

      <div className="flex justify-end">
        <Button 
          size="lg" 
          onClick={onComplete} 
          className="bg-primary hover:bg-primary/90 gap-2 px-8 rounded-full h-14"
        >
          {isFinished ? "Aprender Vocabulario" : "He terminado de leer"} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
