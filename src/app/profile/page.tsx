
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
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
  // Datos simulados (mock) que se conectarán con Firebase Auth/Firestore después
  const user = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    photoUrl: "https://picsum.photos/seed/user/200/200",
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
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Encabezado de Perfil */}
      <div className="relative h-48 rounded-3xl bg-gradient-to-r from-primary to-blue-400 overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 px-4 -mt-16 relative z-10">
        <div className="shrink-0">
          <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
            <AvatarImage src={user.photoUrl} alt={user.name} />
            <AvatarFallback className="text-3xl font-bold bg-accent text-accent-foreground">JD</AvatarFallback>
          </Avatar>
        </div>
        
        <div className="flex-1 space-y-2 pt-16 md:pt-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold font-headline text-slate-900">{user.name}</h1>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Mail className="w-4 h-4" /> {user.email}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-full gap-2 border-slate-200">
                <Settings className="w-4 h-4" /> Editar Perfil
              </Button>
              <Button variant="destructive" className="rounded-full gap-2 opacity-80 hover:opacity-100">
                <LogOut className="w-4 h-4" /> Salir
              </Button>
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <Badge className="bg-accent text-accent-foreground font-bold px-3 py-1">Nivel: {user.level}</Badge>
            <Badge variant="outline" className="bg-white/50 border-blue-100 text-primary flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Miembro desde {user.joinedDate}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {/* Columna de Estadísticas */}
        <div className="md:col-span-2 space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Racha", value: `${user.stats.streak} Días`, icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
              { label: "Puntos", value: user.stats.points, icon: Trophy, color: "text-yellow-600", bg: "bg-yellow-50" },
              { label: "Historias", value: `${user.stats.completedStories}/${user.stats.totalStories}`, icon: BookOpen, color: "text-blue-500", bg: "bg-blue-50" },
              { label: "Precisión", value: `${user.stats.accuracy}%`, icon: Target, color: "text-green-500", bg: "bg-green-50" },
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
                  <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <p className="text-2xl font-black">{stat.value}</p>
                  <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-blue-50 overflow-hidden shadow-sm">
            <CardHeader className="bg-slate-50/50">
              <CardTitle className="text-xl font-bold font-headline flex items-center gap-2 text-primary">
                <BookOpen className="w-5 h-5" /> Tu Progreso de Aprendizaje
              </CardTitle>
              <CardDescription>Resumen de tu dominio en el nivel A1</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-slate-700">Vocabulario Dominado</span>
                  <span className="text-sm font-bold text-primary">65%</span>
                </div>
                <Progress value={65} className="h-3 bg-slate-100" />
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-slate-700">Comprensión Auditiva</span>
                  <span className="text-sm font-bold text-primary">82%</span>
                </div>
                <Progress value={82} className="h-3 bg-slate-100" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-slate-700">Pronunciación (Shadowing)</span>
                  <span className="text-sm font-bold text-primary">40%</span>
                </div>
                <Progress value={40} className="h-3 bg-slate-100" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna Lateral - Logros y Próximos Pasos */}
        <div className="space-y-8">
          <Card className="border-blue-50 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-bold font-headline flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent" /> Logros Recientes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Primeros Pasos", desc: "Completaste tu 1ª historia", unlocked: true },
                { name: "Eco Fluido", desc: "5 sesiones de Shadowing", unlocked: false },
                { name: "Mente Brillante", desc: "100% en un examen", unlocked: true },
              ].map((ach, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${ach.unlocked ? "bg-accent/10" : "opacity-40 grayscale"}`}>
                  <div className={`p-2 rounded-lg ${ach.unlocked ? "bg-accent text-white" : "bg-slate-200"}`}>
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-xs">{ach.name}</p>
                    <p className="text-[10px] text-slate-500">{ach.desc}</p>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-xs text-primary font-bold">Ver todos los logros</Button>
            </CardContent>
          </Card>

          <Card className="bg-primary text-white border-none shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Flame className="w-12 h-12" />
            </div>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-bold text-lg">Próximo Desafío</h3>
              <p className="text-sm text-blue-100">Completa "A Day at the Park" para subir tu nivel de precisión al 95%.</p>
              <Link href="/stories">
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-full gap-2">
                  Continuar <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
