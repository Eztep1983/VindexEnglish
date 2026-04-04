"use client";

import { useParams, useRouter } from "next/navigation";
import { STORIES } from "@/lib/data/stories";
import { useState, useEffect } from "react";
import { StoryView } from "@/components/story/StoryView";
import { QuizView } from "@/components/story/QuizView";
import { FlashcardView } from "@/components/story/FlashcardView";
import { ExamView } from "@/components/story/ExamView";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Info, Trophy, Headphones, Eye, Sparkles, HelpCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type StoryState = 'fase1' | 'fase2' | 'flashcards' | 'quiz' | 'exam';

export default function StoryPlayerPage() {
  const { id } = useParams();
  const router = useRouter();
  const story = STORIES.find(s => s.id === id);
  
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState<StoryState>('fase1');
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
  const steps: StoryState[] = ['fase1', 'fase2', 'flashcards', 'quiz', 'exam'];
  const stepLabels = ['Visual', 'Audio', 'Tarjetas', 'Preguntas', 'Resultado'];
  const stepIcons = [Eye, Headphones, Sparkles, HelpCircle, Trophy];
  
  useEffect(() => {
    const currentStepIndex = steps.indexOf(currentStep);
    const totalSteps = steps.length;
    setProgress((currentStepIndex / (totalSteps - 1)) * 100);
  }, [currentStep]);

  const handleNextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    } else {
      // Si terminamos el examen de este segmento...
      if (currentSegmentIndex < story.segments.length - 1) {
        setCurrentSegmentIndex(prev => prev + 1);
        setCurrentStep('fase1');
      } else {
        // Historia completa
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
          <span className="text-[10px] font-black uppercase text-slate-400">Progreso del Estudiante</span>
          <div className="flex items-center gap-3 w-40 md:w-56">
            <Progress value={progress} className="h-2 bg-slate-100" />
            <span className="text-xs font-black text-primary">{Math.round(progress)}%</span>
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
          {(currentStep === 'fase1' || currentStep === 'fase2') && (
            <StoryView 
              segment={currentSegment} 
              onComplete={handleNextStep} 
              phase={currentStep === 'fase1' ? 1 : 3}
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
          {currentStep === 'quiz' && (
            <QuizView 
              questions={currentSegment.questions} 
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
      
      <div className="flex items-center gap-3 text-xs text-slate-500 justify-center p-5 bg-blue-50/50 rounded-2xl border border-blue-100 italic">
        <Info className="w-4 h-4 text-primary" />
        Esta metodología está optimizada para que conectes lo que ves con lo que escuchas.
      </div>
    </div>
  );
}
