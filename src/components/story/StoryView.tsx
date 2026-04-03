"use client";

import { StorySegment } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Play, Pause, ArrowRight, Volume2 } from "lucide-react";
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
      utterance.rate = 0.8; // Slower for A1 learners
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
          <p className="text-sm text-muted-foreground">Part {segmentNumber} of {totalSegments}</p>
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={togglePlayback}
          className={isPlaying ? "bg-accent/20 border-accent" : ""}
        >
          {isPlaying ? <Pause className="w-5 h-5 text-primary" /> : <Volume2 className="w-5 h-5 text-primary" />}
        </Button>
      </div>

      <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-md">
        <Image 
          src={segment.imageUrl} 
          alt={segment.title} 
          fill 
          className="object-cover"
        />
      </div>

      <div className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100 flex-1">
        <p className="text-2xl leading-relaxed text-slate-800 font-medium">
          {segment.content}
        </p>
      </div>

      <div className="flex justify-end">
        <Button 
          size="lg" 
          onClick={onComplete} 
          className="bg-primary hover:bg-primary/90 gap-2 px-8"
        >
          {isFinished ? "Continue to Quiz" : "I've Finished Reading"} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}