
"use client";

import { STORIES } from "@/lib/data/stories";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, BookOpen, Search, Filter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";

export default function StoriesPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-headline text-primary">Biblioteca de Historias</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Explora nuestra colección de historias diseñadas para ayudarte a pensar y hablar en inglés desde el primer día.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="px-4 py-2 text-sm bg-accent/20 text-accent-foreground border-accent/20">
            Nivel: Todos los A1
          </Badge>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl shadow-sm border border-blue-50">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Buscar por título o tema..." className="pl-10 rounded-xl border-blue-100" />
        </div>
        <Button variant="outline" className="gap-2 rounded-xl border-blue-100">
          <Filter className="w-4 h-4" /> Filtros
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {STORIES.map((story) => (
          <Card key={story.id} className="overflow-hidden group hover:shadow-xl transition-all border-blue-100 flex flex-col">
            <div className="relative h-52">
              <Image 
                src={story.thumbnail} 
                alt={story.title} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
              <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground font-bold">{story.level}</Badge>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Historia</p>
                <h3 className="text-xl font-bold">{story.title}</h3>
              </div>
            </div>
            <CardHeader className="flex-1">
              <CardDescription className="text-slate-600 line-clamp-3 leading-relaxed">
                {story.description}
              </CardDescription>
            </CardHeader>
            <CardFooter className="pt-0">
              <Link href={`/stories/${story.id}`} className="w-full">
                <Button className="w-full gap-2 bg-primary hover:bg-primary/90 h-12 rounded-xl text-md font-bold">
                  <Play className="w-4 h-4 fill-current" /> Comenzar Lección
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {STORIES.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-blue-200">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
          <p className="text-muted-foreground">No se encontraron historias que coincidan con tu búsqueda.</p>
        </div>
      )}
    </div>
  );
}
