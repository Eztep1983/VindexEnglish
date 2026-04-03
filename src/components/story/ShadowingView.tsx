"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, Repeat, CheckCircle2, ArrowRight, Mic } from "lucide-react";

interface ShadowingViewProps {
  content: string;
  onComplete: () => void;
}

export function ShadowingView({ content, onComplete }: ShadowingViewProps) {
  // Split content into short manageable phrases for shadowing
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
        <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
          <Repeat className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold font-headline">Shadowing Practice</h2>
        <p className="text-muted-foreground">Listen and repeat the phrases. Focus on pronunciation!</p>
      </div>

      <div className="w-full max-w-xl bg-white border border-blue-100 rounded-3xl p-8 space-y-8 text-center shadow-inner">
        <div className="space-y-4">
          <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest">Listen Carefully</p>
          <p className="text-3xl font-medium text-slate-800 leading-relaxed">
            {phrases[currentIdx]}
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Button 
            size="lg" 
            variant="outline" 
            onClick={playPhrase}
            className="rounded-full w-full h-16 text-xl gap-3 border-primary text-primary hover:bg-primary/5"
          >
            <Volume2 className="w-6 h-6" /> Play Phrase
          </Button>

          <div className="flex items-center gap-4 w-full">
            <Button 
              size="lg" 
              onClick={() => setIsPracticing(true)}
              className="flex-1 h-16 rounded-full text-xl gap-3 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Mic className="w-6 h-6" /> I'm Repeating
            </Button>
          </div>
        </div>

        {isPracticing && (
          <div className="pt-4 animate-in fade-in slide-in-from-bottom-2 text-green-600 font-bold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> Great job! Try to match the melody of the speaker.
          </div>
        )}
      </div>

      <div className="flex justify-between w-full max-w-xl">
        <p className="text-sm text-muted-foreground self-center">Phrase {currentIdx + 1} of {phrases.length}</p>
        <Button 
          onClick={nextPhrase}
          size="lg"
          className="bg-primary hover:bg-primary/90 gap-2 px-10"
        >
          {currentIdx < phrases.length - 1 ? "Next Phrase" : "Go to Final Exam"} 
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}