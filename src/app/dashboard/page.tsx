import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STORIES } from "@/lib/data/stories";
import { BookOpen, Flame, Target, Trophy, CheckCircle, Clock, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const stats = {
    streak: 5,
    totalStories: 3,
    completedStories: 1,
    accuracy: 94,
    studyTime: "2.5h"
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline text-primary">¡Bienvenido, Esteban!</h1>
          <p className="text-muted-foreground text-lg">Tu viaje con el inglés va genial. ¡Sigue así!</p>
        </div>
        <Badge variant="outline" className="w-fit text-accent border-accent px-4 py-1 text-lg font-bold">
          Nivel Actual: Principiante A1
        </Badge>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {[
          { icon: Flame, label: "Racha de Días", value: `${stats.streak} Días`, color: "text-orange-500", bg: "bg-orange-50" },
          { icon: BookOpen, label: "Historias", value: `${stats.completedStories}/${stats.totalStories}`, color: "text-blue-500", bg: "bg-blue-50" },
          { icon: Target, label: "Precisión", value: `${stats.accuracy}%`, color: "text-green-500", bg: "bg-green-50" },
          { icon: Clock, label: "Tiempo", value: stats.studyTime, color: "text-purple-500", bg: "bg-purple-50" },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Achievements Section */}
        <div className="md:col-span-1 space-y-6">
          <Card className="border-blue-100 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-headline">
                <Trophy className="w-5 h-5 text-accent" /> Logros Obtenidos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { name: "Primeros Pasos", desc: "Completaste tu 1ª historia", icon: CheckCircle, unlocked: true },
                { name: "Puntuación Perfecta", desc: "100% en un examen final", icon: Star, unlocked: true },
                { name: "Cuentacuentos", desc: "Completa todas las historias A1", icon: Trophy, unlocked: false },
                { name: "Eco Fluido", desc: "10 sesiones de Shadowing", icon: Target, unlocked: false },
              ].map((ach, i) => (
                <div key={i} className={`flex items-center gap-4 ${ach.unlocked ? "" : "opacity-40 grayscale"}`}>
                  <div className={`p-2 rounded-lg ${ach.unlocked ? "bg-accent/20 text-accent" : "bg-muted"}`}>
                    <ach.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{ach.name}</p>
                    <p className="text-xs text-muted-foreground">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Story Progress Section */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold font-headline flex items-center gap-2 text-primary">
            Continuar Aprendiendo
          </h2>
          <div className="space-y-4">
            {STORIES.map((story) => {
              const isCompleted = story.id === 'the-new-neighbor'; 
              return (
                <Card key={story.id} className={`overflow-hidden border-blue-100 group hover:border-primary/50 transition-colors ${isCompleted ? 'bg-green-50/20' : ''}`}>
                  <CardContent className="p-0 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pr-6">
                    <div className="relative w-full sm:w-32 h-32 shrink-0">
                      <Image src={story.thumbnail} alt={story.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 space-y-1 p-4 sm:p-0 w-full text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                        <h3 className="font-bold text-lg">{story.title}</h3>
                        {isCompleted && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                            Completada
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">{story.description}</p>
                      <div className="flex items-center justify-center sm:justify-start gap-4 pt-2">
                        <Link href={`/stories/${story.id}`}>
                          <Button size="sm" variant={isCompleted ? "outline" : "default"} className="rounded-full px-6">
                            {isCompleted ? "Repetir Historia" : "Continuar"}
                          </Button>
                        </Link>
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Nivel {story.level}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
