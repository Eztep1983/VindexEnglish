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
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

type StoryState = 'reading' | 'vocabulary' | 'shadowing' | 'quiz' | 'output' | 'exam';

export default function StoryPlayerPage() {
  const { id } = useParams();
  const router = useRouter();
  const story = STORIES.find(s => s.id === id);
  
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState<StoryState>('reading');
  const [progress, setProgress] = useState(0);

  if (!story) return <div className="p-8 text-center">Historia no encontrada.</div>;

  const currentSegment = story.segments[currentSegmentIndex];
  
  // Flujo Metodología Vindex: Input -> Memoria -> Pronunciación -> Comprensión -> Output -> Progreso
  const steps: StoryState[] = ['reading', 'vocabulary', 'shadowing', 'quiz', 'output'];
  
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
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ChevronLeft className="w-4 h-4" /> Volver a la Biblioteca
          </Button>
        </Link>
        <div className="text-right">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Progreso de la Historia</p>
          <div className="flex items-center gap-3 w-48 md:w-64">
            <Progress value={progress} className="h-2 bg-blue-100" />
            <span className="text-sm font-bold text-primary min-w-[3rem]">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-blue-100 shadow-sm min-h-[600px] flex flex-col overflow-hidden">
        {/* Step Indicator Bar */}
        <div className="grid grid-cols-5 border-b border-blue-50 bg-slate-50/50">
          {steps.map((step, idx) => {
            const isActive = currentStep === step;
            const isCompleted = steps.indexOf(currentStep) > idx;
            return (
              <div 
                key={step} 
                className={`py-3 text-[10px] font-bold uppercase text-center transition-colors
                  ${isActive ? 'bg-primary text-white' : ''}
                  ${isCompleted ? 'text-primary' : 'text-muted-foreground opacity-50'}
                `}
              >
                Paso {idx + 1}
              </div>
            );
          })}
        </div>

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
  );
}
