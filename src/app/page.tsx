import Link from "next/link";
import { STORIES } from "@/lib/data/stories";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Sparkles, BookOpen, Repeat, BarChart3, Rocket } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-primary text-white p-8 md:p-16 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-6">
          <Badge className="bg-accent text-accent-foreground font-bold hover:bg-accent/80 px-4 py-1">Curso Gratuito de Inglés A1</Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight">
            Domina el Inglés con <span className="text-accent italic">Historias</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-lg">
            Aprendizaje inmersivo con audio sincronizado, tarjetas de vocabulario y práctica de pronunciación. Diseñado especialmente para hispanohablantes.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/stories">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8">
                Empieza a Aprender
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8">
              Ver Metodología
            </Button>
          </div>
        </div>
        <div className="flex-1 relative w-full h-64 md:h-96">
          <Image 
            src="https://picsum.photos/seed/vindex-hero/800/600" 
            alt="Aprendiendo inglés"
            fill
            className="object-cover rounded-2xl shadow-2xl"
            data-ai-hint="language learning"
          />
        </div>
      </section>

      {/* Metodología Vindex */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-headline flex items-center justify-center gap-2">
            <Rocket className="text-accent w-8 h-8" /> Nuestra Metodología
          </h2>
          <p className="text-muted-foreground">Aprende + Practica + Habla + Avanza</p>
        </div>
        <div className="grid md:grid-cols-6 gap-4">
          {[
            { step: "1", title: "Input", desc: "Escucha y entiende", color: "bg-blue-100 text-blue-700" },
            { step: "2", title: "Memoria", desc: "Vocabulario clave", color: "bg-green-100 text-green-700" },
            { step: "3", title: "Habla", desc: "Practica Shadowing", color: "bg-orange-100 text-orange-700" },
            { step: "4", title: "Comprensión", desc: "Responde preguntas", color: "bg-purple-100 text-purple-700" },
            { step: "5", title: "Output", desc: "Expresión libre", color: "bg-pink-100 text-pink-700" },
            { step: "6", title: "Progreso", desc: "Gana recompensas", color: "bg-yellow-100 text-yellow-700" },
          ].map((m, i) => (
            <div key={i} className={`${m.color} p-4 rounded-2xl text-center space-y-1`}>
              <div className="text-xs font-bold uppercase">Paso {m.step}</div>
              <div className="font-bold text-lg">{m.title}</div>
              <div className="text-[10px] leading-tight opacity-80">{m.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story List */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold font-headline">Elige tu Historia</h2>
          <Link href="/stories">
            <Button variant="link" className="text-primary font-bold">Ver todas las Historias A1</Button>
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {STORIES.map((story) => (
            <Card key={story.id} className="overflow-hidden group hover:shadow-xl transition-all border-blue-100">
              <div className="relative h-48">
                <Image 
                  src={story.thumbnail} 
                  alt={story.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-white">{story.level}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="group-hover:text-primary transition-colors">{story.title}</CardTitle>
                <CardDescription className="line-clamp-2">{story.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href={`/stories/${story.id}`} className="w-full">
                  <Button className="w-full gap-2 bg-primary hover:bg-primary/90">
                    <Play className="w-4 h-4" /> Empezar a Escuchar
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Vindex */}
      <section className="bg-white rounded-3xl border border-blue-100 p-12 text-center space-y-6">
        <h2 className="text-3xl font-bold font-headline">¿Por qué Vindex English?</h2>
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          Creemos que la mejor forma de aprender es a través del contexto. Nuestras historias están escritas específicamente para hispanohablantes de nivel A1, usando vocabulario de alta frecuencia y estructuras gramaticales útiles para la vida real.
        </p>
        <div className="flex justify-center gap-12 pt-4">
          <div>
            <div className="text-3xl font-bold text-primary">100%</div>
            <div className="text-sm text-muted-foreground">Gratis</div>
          </div>
          <div className="border-r border-blue-100" />
          <div>
            <div className="text-3xl font-bold text-primary">A1</div>
            <div className="text-sm text-muted-foreground">Enfocado</div>
          </div>
          <div className="border-r border-blue-100" />
          <div>
            <div className="text-3xl font-bold text-primary">3</div>
            <div className="text-sm text-muted-foreground">Historias</div>
          </div>
        </div>
      </section>
    </div>
  );
}
