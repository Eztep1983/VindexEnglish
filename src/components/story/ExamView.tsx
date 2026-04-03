"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Trophy, Star, CheckCircle, RefreshCcw, Home } from "lucide-react";

interface ExamViewProps {
  storyTitle: string;
  onFinish: () => void;
}

export function ExamView({ storyTitle, onFinish }: ExamViewProps) {
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Simple simulated exam completion
  useEffect(() => {
    const timer = setTimeout(() => {
      setScore(100); // For the simulation, assume full marks
      setShowResult(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col h-full p-6 md:p-10 items-center justify-center text-center">
      {!showResult ? (
        <div className="space-y-6">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-primary border-t-accent rounded-full animate-spin mx-auto" />
            <Trophy className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold font-headline">Calculating your Score...</h2>
          <p className="text-muted-foreground italic">Reviewing your performance in "{storyTitle}"</p>
        </div>
      ) : (
        <div className="space-y-8 animate-in zoom-in-95 fade-in duration-500 max-w-md">
          <div className="space-y-2">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-accent-foreground">
              <Trophy className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold font-headline">Congratulations!</h2>
            <p className="text-muted-foreground">You have mastered the A1 story:</p>
            <h3 className="text-xl font-bold text-primary">{storyTitle}</h3>
          </div>

          <div className="bg-blue-50 border border-blue-100 p-8 rounded-3xl space-y-4">
            <div className="text-sm font-bold text-primary/60 uppercase tracking-widest">Final Score</div>
            <div className="text-6xl font-black text-primary">{score}%</div>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <div className="text-sm text-green-700 font-medium flex items-center justify-center gap-1">
              <CheckCircle className="w-4 h-4" /> Mastery badge unlocked!
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="gap-2" onClick={() => window.location.reload()}>
              <RefreshCcw className="w-4 h-4" /> Retake Story
            </Button>
            <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={onFinish}>
              <Home className="w-4 h-4" /> Dashboard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}