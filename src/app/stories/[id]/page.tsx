
"use client";

import { useParams, useRouter } from "next/navigation";
import { STORIES } from "@/lib/data/stories";
import { useState, useEffect } from "react";
import { StoryView } from "@/components/story/StoryView";
import { QuizView } from "@/components/story/QuizView";
import { FlashcardView } from "@/components/story/FlashcardView";
import { ShadowingView } from "@/components/story/ShadowingView";
import { ExamView } from "@/components/story/ExamView";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Info, Trophy, Headphones, Eye, Sparkles, HelpCircle, Mic } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type StoryState = 'visual' | 'audio' | 'flashcards' | 'shadowing' | 'quiz' | 'result';

export default function StoryPlayerPage() {
  const { id } = useParams();
  const router = useRouter();
  const story = STORIES.find(s => s.id === id);
  
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState<StoryState>('visual');
  const [progress, setProgress] = useState(0);

  if (!story) return (
    <div className="p-20 text-center space-y-4">
      <h2 className="text-2xl font-bold">Historia no encontrada.</h2>
      <Link href="/stories">
        <Button>Volver a la Biblioteca</Button>
      </Link>
    </div>
  );

  const currentSegment = story.segments[currentSegmentIndex];
  const steps: StoryState[] = ['visual', 'audio', 'flashcards', 'shadowing', 'quiz', 'result'];
  const stepLabels = ['Visual', 'Audio', 'Tarjetas', 'Shadowing', 'Preguntas', 'Resultado'];
  const stepIcons = [Eye, Headphones, Sparkles, Mic, HelpCircle, Trophy];
  
  useEffect(() => {
    const currentStepIndex = steps.indexOf(currentStep);
    const totalSteps = steps.length;
    // Progreso basado en el paso actual y el segmento actual
    const segmentProgress = (currentSegmentIndex / story.segments.length) * 100;
    const stepProgressInSegment = (currentStepIndex / steps.length) * (100 / story.segments.length);
    setProgress(Math.round(segmentProgress + stepProgressInSegment));
  }, [currentStep, currentSegmentIndex, story.segments.length]);

  const handleNextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    } else {
      // Si terminamos el examen de este segmento...
      if (currentSegmentIndex < story.segments.length - 1) {
        setCurrentSegmentIndex(prev => prev + 1);
        setCurrentStep('visual');
      } else {
        // Historia completa
        setCurrentStep('result');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between px-2">
        <Link href="/stories">
          <Button variant="ghost" size="sm" className="gap-2 text-slate-500 hover:text-primary rounded-full">
            <ChevronLeft className="w-4 h-4" /> Salir
          </Button>
        </Link>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] font-black uppercase text-slate-400">Tu Progreso Vindex</span>
          <div className="flex items-center gap-3 w-40 md:w-56">
            <Progress value={progress} className="h-2 bg-slate-100" />
            <span className="text-xs font-black text-primary">{progress}%</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-blue-900/10 min-h-[600px] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Navegador de Pasos de la Metodología */}
        <div className="flex border-b border-slate-50 bg-slate-50/50">
          {steps.map((step, idx) => {
            const isActive = currentStep === step;
            const isCompleted = steps.indexOf(currentStep) > idx;
            const Icon = stepIcons[idx];
            return (
              <div 
                key={step} 
                className={cn(
                  "flex-1 py-4 text-[10px] font-black uppercase text-center transition-all relative",
                  isActive ? 'bg-white text-primary' : isCompleted ? 'text-green-500' : 'text-slate-300'
                )}
              >
                <div className="flex flex-col items-center gap-1">
                  <Icon className={cn("w-4 h-4 mb-1", isActive ? "text-primary" : "")} />
                  <span className="hidden xs:inline">{stepLabels[idx]}</span>
                </div>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
                )}
              </div>
            );
          })}
        </div>

        {/* Contenido según Paso */}
        <div className="flex-1 flex flex-col bg-white">
          {currentStep === 'visual' && (
            <StoryView 
              segment={currentSegment} 
              onComplete={handleNextStep} 
              phase={1}
              segmentNumber={currentSegmentIndex + 1}
              totalSegments={story.segments.length}
            />
          )}
          {currentStep === 'audio' && (
            <StoryView 
              segment={currentSegment} 
              onComplete={handleNextStep} 
              phase={3} // Fase 3 en StoryView es solo audio
              segmentNumber={currentSegmentIndex + 1}
              totalSegments={story.segments.length}
            />
          )}
          {currentStep === 'flashcards' && (
            <FlashcardView 
              vocabulary={currentSegment.vocabulary} 
              onComplete={handleNextStep} 
            />
          )}
          {currentStep === 'shadowing' && (
            <ShadowingView 
              content={currentSegment.content} 
              onComplete={handleNextStep} 
            />
          )}
          {currentStep === 'quiz' && (
            <QuizView 
              questions={currentSegment.questions} 
              onComplete={handleNextStep} 
            />
          )}
          {currentStep === 'result' && (
            <ExamView 
              storyTitle={story.title} 
              onFinish={() => router.push('/dashboard')} 
            />
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-3 text-xs text-slate-500 justify-center p-5 bg-blue-50/50 rounded-2xl border border-blue-100 italic">
        <Info className="w-4 h-4 text-primary" />
        Cada paso está diseñado para que tu cerebro absorba el inglés de forma natural.
      </div>
    </div>
  );
}
