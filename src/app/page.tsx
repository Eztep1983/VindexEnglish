import Link from "next/link";
import { STORIES } from "@/lib/data/stories";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Sparkles, BookOpen, Repeat, BarChart3 } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-primary text-white p-8 md:p-16 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-6">
          <Badge className="bg-accent text-accent-foreground font-bold hover:bg-accent/80 px-4 py-1">Free A1 English Course</Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight">
            Learn English through <span className="text-accent italic">Stories</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-lg">
            Immersive learning with interactive audio stories, vocabulary flashcards, and simulated shadowing practice. Designed for adult learners.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8">
              Start Learning Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8">
              View All Stories
            </Button>
          </div>
        </div>
        <div className="flex-1 relative w-full h-64 md:h-96">
          <Image 
            src="https://picsum.photos/seed/vindex-hero/800/600" 
            alt="Learning English"
            fill
            className="object-cover rounded-2xl shadow-2xl"
            data-ai-hint="language learning"
          />
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-4 gap-6">
        {[
          { icon: BookOpen, title: "Interactive Player", desc: "Audio with synchronized subtitles" },
          { icon: Sparkles, title: "Comprehension", desc: "Quizzes after each segment" },
          { icon: Repeat, title: "Shadowing", desc: "Practice speaking and pronunciation" },
          { icon: BarChart3, title: "Track Progress", desc: "View scores and learning streak" },
        ].map((feature, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-blue-100 flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary">
              <feature.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Story List */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold font-headline">Choose your Story</h2>
          <Link href="/stories">
            <Button variant="link" className="text-primary font-bold">View all A1 Stories</Button>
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
                    <Play className="w-4 h-4" /> Start Listening
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust/Info Section */}
      <section className="bg-white rounded-3xl border border-blue-100 p-12 text-center space-y-6">
        <h2 className="text-3xl font-bold font-headline">Why Vindex English?</h2>
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          We believe the best way to learn is through context. Our stories are specifically written for A1 level learners using high-frequency vocabulary and simple sentence structures that reflect real-life situations.
        </p>
        <div className="flex justify-center gap-12 pt-4">
          <div>
            <div className="text-3xl font-bold text-primary">100%</div>
            <div className="text-sm text-muted-foreground">Free Access</div>
          </div>
          <div className="border-r border-blue-100" />
          <div>
            <div className="text-3xl font-bold text-primary">A1</div>
            <div className="text-sm text-muted-foreground">Level Focused</div>
          </div>
          <div className="border-r border-blue-100" />
          <div>
            <div className="text-3xl font-bold text-primary">3</div>
            <div className="text-sm text-muted-foreground">Full Stories</div>
          </div>
        </div>
      </section>
    </div>
  );
}