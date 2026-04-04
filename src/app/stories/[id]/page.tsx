
"use client";

import { useParams, useRouter } from "next/navigation";
import { STORIES } from "@/lib/data/stories";
import { useState, useEffect } from "react";
import { StoryView } from "@/components/story/StoryView";
import { QuizView } from "@/components/story/QuizView";
import { FlashcardView } from "@/components/story/FlashcardView";
import { ShadowingView } from "@/components/story/ShadowingView";
import { OutputView } from "@/components/story/OutputView";
import { ExamView } from "@/components/story/ExamView";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Info } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type StoryState = 'reading' | 'vocabulary' | 'shadowing' | 'quiz' | 'output' | 'exam';

export default function StoryPlayerPage() {
  const { id } = useParams();
  const router = useRouter();
  const story = STORIES.find(s => s.id === id);
  
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState<StoryState>('reading');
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
  const steps: StoryState[] = ['reading', 'vocabulary', 'shadowing', 'quiz', 'output'];
  const stepLabels = ['Lectura', 'Vocabulario', 'Habla', 'Prueba', 'Expresión'];
  
  useEffect(() => {
    const totalStepsPerSegment = steps.length;
    const totalSegments = story.segments.length;
    const currentStepIndex = steps.indexOf(currentStep);
    
    if (currentStep === 'exam') {
      setProgress(100);
    } else {
      const segmentBase = (currentSegmentIndex / totalSegments) * 100;
      const stepValue = (currentStepIndex / totalStepsPerSegment) * (100 / totalSegments);
      setProgress(segmentBase + stepValue);
    }
  }, [currentStep, currentSegmentIndex, story.segments.length]);

  const handleNextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (currentStep === 'reading') setCurrentStep('vocabulary');
    else if (currentStep === 'vocabulary') setCurrentStep('shadowing');
    else if (currentStep === 'shadowing') setCurrentStep('quiz');
    else if (currentStep === 'quiz') setCurrentStep('output');
    else if (currentStep === 'output') {
      if (currentSegmentIndex < story.segments.length - 1) {
        setCurrentSegmentIndex(prev => prev + 1);
        setCurrentStep('reading');
      } else {
        setCurrentStep('exam');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <Link href="/stories">
          <Button variant="ghost" size="sm" className="gap-2 text-slate-500 hover:text-primary hover:bg-primary/5 rounded-full">
            <ChevronLeft className="w-4 h-4" /> Volver a la Biblioteca
          </Button>
        </Link>
        <div className="text-right hidden sm:block">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black mb-1">Tu Progreso</p>
          <div className="flex items-center gap-3 w-48 md:w-64">
            <Progress value={progress} className="h-2 bg-blue-100" />
            <span className="text-sm font-black text-primary min-w-[3rem]">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-blue-100 shadow-xl shadow-blue-900/5 min-h-[650px] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Paso a paso visual */}
        <div className="flex border-b border-blue-50 bg-slate-50/30 overflow-x-auto no-scrollbar">
          {steps.map((step, idx) => {
            const isActive = currentStep === step;
            const isCompleted = steps.indexOf(currentStep) > idx;
            return (
              <div 
                key={step} 
                className={cn(
                  "flex-1 min-w-[80px] py-4 text-[10px] font-black uppercase text-center transition-all relative border-r border-blue-50 last:border-0",
                  isActive ? 'bg-primary text-white shadow-inner' : '',
                  isCompleted ? 'text-primary bg-white/50' : !isActive ? 'text-slate-300' : ''
                )}
              >
                <div className="flex flex-col items-center gap-1">
                  <span className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center text-[8px] border-2",
                    isActive ? "border-white" : isCompleted ? "border-primary bg-primary text-white" : "border-slate-200"
                  )}>
                    {idx + 1}
                  </span>
                  <span className="hidden xs:inline">{stepLabels[idx]}</span>
                </div>
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45" />
                )}
              </div>
            );
          })}
        </div>

        {/* Contenido Dinámico */}
        <div className="flex-1 flex flex-col bg-white">
          {currentStep === 'reading' && (
            <StoryView 
              segment={currentSegment} 
              onComplete={handleNextStep} 
              segmentNumber={currentSegmentIndex + 1}
              totalSegments={story.segments.length}
            />
          )}
          {currentStep === 'vocabulary' && (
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
          {currentStep === 'output' && (
            <OutputView 
              segmentId={currentSegment.id}
              onComplete={handleNextStep} 
            />
          )}
          {currentStep === 'exam' && (
            <ExamView 
              storyTitle={story.title} 
              onFinish={() => router.push('/dashboard')} 
            />
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center p-4 bg-slate-50 rounded-2xl border border-dashed border-blue-100 italic">
        <Info className="w-3 h-3 text-primary" />
        Sigue el flujo Vindex: Escucha, Memoriza, Pronuncia, Comprende y Exprésate.
      </div>
    </div>
  );
}
