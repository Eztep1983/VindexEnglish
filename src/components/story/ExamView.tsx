"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Trophy, Star, CheckCircle, RefreshCcw, Home, ArrowRight } from "lucide-react";

interface ExamViewProps {
  storyTitle: string;
  onFinish: () => void;
}

export function ExamView({ storyTitle, onFinish }: ExamViewProps) {
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setScore(100);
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
          <h2 className="text-2xl font-bold font-headline">Calculando tus recompensas...</h2>
          <p className="text-muted-foreground italic">Has completado con éxito: "{storyTitle}"</p>
        </div>
      ) : (
        <div className="space-y-8 animate-in zoom-in-95 fade-in duration-500 max-w-md">
          <div className="space-y-2">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-accent-foreground shadow-lg">
              <Trophy className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold font-headline">¡Misión Completada!</h2>
            <p className="text-muted-foreground">Has dominado la historia de nivel A1:</p>
            <h3 className="text-xl font-bold text-primary">{storyTitle}</h3>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 p-8 rounded-3xl space-y-4 shadow-sm">
            <div className="flex justify-between items-center text-xs font-bold text-yellow-700 uppercase tracking-widest">
              <span>Puntos ganados</span>
              <span>Insignia desbloqueada</span>
            </div>
            <div className="text-6xl font-black text-yellow-600">+50 pts</div>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-sm text-green-700 font-medium flex items-center justify-center gap-1">
              <CheckCircle className="w-4 h-4" /> ¡Logro "Primeros Pasos" obtenido!
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl text-left border border-blue-100">
            <p className="text-xs font-bold text-blue-700 uppercase mb-1">Próximo desafío:</p>
            <p className="text-sm text-slate-700">En el próximo capítulo aprenderás sobre la escuela y cómo hacer nuevos amigos...</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Button className="bg-primary hover:bg-primary/90 h-14 rounded-full text-lg gap-2" onClick={onFinish}>
              Siguiente Historia <ArrowRight className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 rounded-full gap-2" onClick={() => window.location.reload()}>
                <RefreshCcw className="w-4 h-4" /> Repetir
              </Button>
              <Button variant="ghost" className="flex-1 rounded-full gap-2" onClick={onFinish}>
                <Home className="w-4 h-4" /> Inicio
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
