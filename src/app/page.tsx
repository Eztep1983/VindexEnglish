import Link from "next/link";
import { STORIES } from "@/lib/data/stories";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Sparkles, BookOpen, Repeat, BarChart3, Rocket, CheckCircle2, Trophy } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative rounded-[2.5rem] overflow-hidden bg-primary text-white p-8 md:p-20 flex flex-col lg:flex-row items-center gap-12 shadow-2xl shadow-primary/20">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
        <div className="flex-1 space-y-8 relative z-10 text-center lg:text-left">
          <Badge className="bg-accent text-accent-foreground font-black hover:bg-accent/80 px-6 py-2 rounded-full uppercase tracking-widest text-xs">
            Curso Gratuito de Inglés A1
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold font-headline leading-tight">
            Domina el Inglés con <span className="text-accent italic">Historias</span>
          </h1>
          <p className="text-lg md:text-2xl text-blue-100 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Aprendizaje inmersivo diseñado especialmente para hispanohablantes. Escucha, entiende y habla desde el primer día.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <Link href="/stories">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-xl px-10 h-16 rounded-full font-bold shadow-xl shadow-black/20">
                Empezar Ahora
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-xl px-10 h-16 rounded-full font-bold">
                Mi Progreso
              </Button>
            </Link>
          </div>
        </div>
        <div className="flex-1 relative w-full h-80 md:h-[500px] z-10">
          <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-3xl -rotate-6"></div>
          <Image 
            src="https://picsum.photos/seed/vindex-hero/1000/800" 
            alt="Aprendiendo inglés"
            fill
            className="object-cover rounded-3xl shadow-2xl border-4 border-white/20 relative"
            data-ai-hint="language learning"
          />
        </div>
      </section>

      {/* Metodología Vindex */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <Badge variant="outline" className="border-primary text-primary px-4 py-1 rounded-full uppercase font-bold text-[10px] tracking-widest">
            Nuestra Metodología
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-headline flex items-center justify-center gap-3">
            Aprende como un <span className="text-primary">Nativo</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            El método Vindex utiliza la ciencia del lenguaje para que tu cerebro absorba el inglés de forma natural y duradera.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { step: "1", title: "Visual", desc: "Escucha y lee con colores", color: "bg-blue-100 text-blue-700", icon: Sparkles },
            { step: "2", title: "Audio", desc: "Entrena tu oído", color: "bg-green-100 text-green-700", icon: BookOpen },
            { step: "3", title: "Memoria", desc: "Frases del mundo real", color: "bg-orange-100 text-orange-700", icon: Repeat },
            { step: "4", title: "Habla", desc: "Práctica de Shadowing", color: "bg-purple-100 text-purple-700", icon: Rocket },
            { step: "5", title: "Examen", desc: "Valida lo aprendido", color: "bg-pink-100 text-pink-700", icon: BarChart3 },
            { step: "6", title: "Éxito", desc: "Gana recompensas", color: "bg-yellow-100 text-yellow-700", icon: Trophy },
          ].map((m, i) => (
            <div key={i} className={`${m.color} p-6 rounded-[2rem] text-center space-y-3 shadow-sm hover:scale-105 transition-transform border border-white/50`}>
              <div className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center mx-auto mb-2">
                <m.icon className="w-5 h-5" />
              </div>
              <div className="font-black text-lg">{m.title}</div>
              <div className="text-[11px] leading-tight font-bold opacity-80 uppercase">{m.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story List Preview */}
      <section className="space-y-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-blue-50 pb-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Historias Recomendadas</h2>
            <p className="text-muted-foreground">Empieza con estas lecciones de nivel A1.</p>
          </div>
          <Link href="/stories">
            <Button variant="link" className="text-primary font-bold text-lg gap-2">
              Ver biblioteca completa <Rocket className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {STORIES.map((story) => (
            <Card key={story.id} className="overflow-hidden group hover:shadow-2xl transition-all border-blue-100 rounded-[2rem]">
              <div className="relative h-56">
                <Image 
                  src={story.thumbnail} 
                  alt={story.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                <Badge className="absolute top-4 right-4 bg-primary text-white font-black px-3 py-1">{story.level}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="group-hover:text-primary transition-colors text-2xl font-headline">{story.title}</CardTitle>
                <CardDescription className="line-clamp-2 text-md leading-relaxed">{story.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href={`/stories/${story.id}`} className="w-full">
                  <Button className="w-full gap-2 bg-primary hover:bg-primary/90 h-14 rounded-full text-lg font-bold">
                    <Play className="w-5 h-5 fill-current" /> Comenzar Lección
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Vindex Section */}
      <section className="bg-white rounded-[3rem] border border-blue-100 p-12 md:p-20 text-center space-y-10 shadow-xl shadow-blue-900/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-accent/10 rounded-full -translate-x-16 -translate-y-16 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary/10 rounded-full translate-x-24 translate-y-24 blur-3xl"></div>
        
        <div className="space-y-4 relative z-10">
          <h2 className="text-4xl font-bold font-headline">¿Por qué Vindex English?</h2>
          <p className="max-w-3xl mx-auto text-muted-foreground text-xl leading-relaxed">
            Hemos diseñado el curso de inglés gratuito más inmersivo para hispanohablantes. 
            No memorizas reglas, <span className="text-primary font-bold">vives el idioma.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 pt-8 relative z-10">
          <div className="space-y-3">
            <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="text-3xl font-black text-slate-800">100% Gratis</div>
            <p className="text-sm text-slate-500 font-medium">Sin suscripciones ni costes ocultos.</p>
          </div>
          <div className="space-y-3">
            <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <Rocket className="w-8 h-8" />
            </div>
            <div className="text-3xl font-black text-slate-800">Nivel A1</div>
            <p className="text-sm text-slate-500 font-medium">Enfocado en resultados reales desde cero.</p>
          </div>
          <div className="space-y-3">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="text-3xl font-black text-slate-800">Cerebro AI</div>
            <p className="text-sm text-slate-500 font-medium">Feedback personalizado en cada paso.</p>
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <section className="text-center space-y-8 pb-20">
        <h3 className="text-3xl font-bold font-headline">¿Listo para hablar inglés?</h3>
        <Link href="/stories">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-2xl px-16 h-20 rounded-full font-bold shadow-2xl shadow-primary/30">
            ¡Quiero Empezar Ya!
          </Button>
        </Link>
        <p className="text-muted-foreground font-medium">Únete a Esteban y otros estudiantes que ya están aprendiendo.</p>
      </section>
    </div>
  );
}
