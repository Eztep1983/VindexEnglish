
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Flame, 
  Target, 
  BookOpen, 
  Settings, 
  LogOut, 
  Mail, 
  Calendar,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const user = {
    name: "Estudiante Vindex",
    email: "estudiante@vindex.com",
    photoUrl: "https://picsum.photos/seed/user-vindex/200/200",
    level: "Principiante A1",
    joinedDate: "Marzo 2024",
    stats: {
      streak: 5,
      completedStories: 1,
      totalStories: 3,
      accuracy: 94,
      points: 450
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 md:space-y-8 animate-in fade-in duration-500 pb-20 px-4">
      {/* Encabezado de Perfil */}
      <div className="relative h-32 md:h-48 rounded-2xl md:rounded-3xl bg-gradient-to-r from-primary to-blue-400 overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 -mt-12 md:-mt-16 relative z-10 px-2">
        <div className="shrink-0 flex justify-center md:block">
          <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-white shadow-xl">
            <AvatarImage src={user.photoUrl} alt={user.name} />
            <AvatarFallback className="text-2xl md:text-3xl font-bold bg-accent text-accent-foreground">EV</AvatarFallback>
          </Avatar>
        </div>
        
        <div className="flex-1 space-y-3 pt-2 md:pt-20 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-headline text-slate-900">{user.name}</h1>
              <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 text-sm">
                <Mail className="w-4 h-4" /> {user.email}
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="outline" size="sm" className="rounded-full gap-2 border-slate-200">
                <Settings className="w-4 h-4" /> Ajustes
              </Button>
              <Button variant="destructive" size="sm" className="rounded-full gap-2 opacity-80 hover:opacity-100">
                <LogOut className="w-4 h-4" /> Salir
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1">
            <Badge className="bg-accent text-accent-foreground font-bold px-3 py-1">Nivel: {user.level}</Badge>
            <Badge variant="outline" className="bg-white/50 border-blue-100 text-primary flex items-center gap-1 text-xs">
              <Calendar className="w-3 h-3" /> Miembro desde {user.joinedDate}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-4">
        {/* Columna de Estadísticas */}
        <div className="md:col-span-2 space-y-6 md:space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
            {[
              { label: "Racha", value: `${user.stats.streak} Días`, icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
              { label: "Puntos", value: user.stats.points, icon: Trophy, color: "text-yellow-600", bg: "bg-yellow-50" },
              { label: "Historias", value: `${user.stats.completedStories}/${user.stats.totalStories}`, icon: BookOpen, color: "text-blue-500", bg: "bg-blue-50" },
              { label: "Éxito", value: `${user.stats.accuracy}%`, icon: Target, color: "text-green-500", bg: "bg-green-50" },
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-3 md:p-4 flex flex-col items-center text-center space-y-1 md:space-y-2">
                  <div className={`${stat.bg} ${stat.color} p-2 md:p-3 rounded-xl md:rounded-2xl`}>
                    <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <p className="text-lg md:text-2xl font-black">{stat.value}</p>
                  <p className="text-[8px] md:text-[10px] font-bold uppercase text-slate-400 tracking-widest">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-blue-50 overflow-hidden shadow-sm">
            <CardHeader className="bg-slate-50/50 p-4 md:p-6">
              <CardTitle className="text-lg md:text-xl font-bold font-headline flex items-center gap-2 text-primary">
                <BookOpen className="w-5 h-5" /> Tu Progreso Actual
              </CardTitle>
              <CardDescription className="text-xs md:text-sm">Nivel de dominio en A1</CardDescription>
            </CardHeader>
            <CardContent className="p-4 md:p-8 space-y-6 md:space-y-8">
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-sm md:text-base text-slate-700">Vocabulario</span>
                  <span className="text-xs md:text-sm font-bold text-primary">65%</span>
                </div>
                <Progress value={65} className="h-2 md:h-3 bg-slate-100" />
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-sm md:text-base text-slate-700">Comprensión Auditiva</span>
                  <span className="text-xs md:text-sm font-bold text-primary">82%</span>
                </div>
                <Progress value={82} className="h-2 md:h-3 bg-slate-100" />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-sm md:text-base text-slate-700">Pronunciación</span>
                  <span className="text-xs md:text-sm font-bold text-primary">40%</span>
                </div>
                <Progress value={40} className="h-2 md:h-3 bg-slate-100" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna Lateral */}
        <div className="space-y-6 md:space-y-8">
          <Card className="border-blue-50 shadow-sm">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-lg md:text-xl font-bold font-headline flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent" /> Logros Recientes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 space-y-3 md:space-y-4">
              {[
                { name: "Primeros Pasos", desc: "Completaste tu 1ª historia", unlocked: true },
                { name: "Mente Brillante", desc: "100% en un examen", unlocked: true },
                { name: "Eco Fluido", desc: "5 sesiones de Shadowing", unlocked: false },
              ].map((ach, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${ach.unlocked ? "bg-accent/10" : "opacity-40 grayscale"}`}>
                  <div className={`p-2 rounded-lg ${ach.unlocked ? "bg-accent text-white" : "bg-slate-200"}`}>
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-[10px] md:text-xs">{ach.name}</p>
                    <p className="text-[9px] md:text-[10px] text-slate-500">{ach.desc}</p>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-xs text-primary font-bold">Ver todos</Button>
            </CardContent>
          </Card>

          <Card className="bg-primary text-white border-none shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Flame className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <CardContent className="p-5 md:p-6 space-y-3 md:space-y-4">
              <h3 className="font-bold text-base md:text-lg">Próximo Desafío</h3>
              <p className="text-xs md:text-sm text-blue-100">Completa "A Day at the Park" para mejorar tu racha.</p>
              <Link href="/stories">
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-full gap-2 text-xs md:text-sm">
                  Continuar Aprendiendo <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
