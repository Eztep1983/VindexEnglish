import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STORIES } from "@/lib/data/stories";
import { BookOpen, Flame, Target, Trophy, CheckCircle, Clock } from "lucide-react";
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
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline">Welcome back, Jane!</h1>
          <p className="text-muted-foreground text-lg">Your English journey is going great. Keep up the momentum!</p>
        </div>
        <Badge variant="outline" className="w-fit text-primary border-primary px-4 py-1 text-lg">
          Current Level: A1 Learner
        </Badge>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {[
          { icon: Flame, label: "Day Streak", value: `${stats.streak} Days`, color: "text-orange-500", bg: "bg-orange-50" },
          { icon: BookOpen, label: "Stories", value: `${stats.completedStories}/${stats.totalStories}`, color: "text-blue-500", bg: "bg-blue-50" },
          { icon: Target, label: "Accuracy", value: `${stats.accuracy}%`, color: "text-green-500", bg: "bg-green-50" },
          { icon: Clock, label: "Study Time", value: stats.studyTime, color: "text-purple-500", bg: "bg-purple-50" },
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
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Trophy className="w-5 h-5 text-accent" /> Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { name: "First Steps", desc: "Completed 1st story", icon: CheckCircle, unlocked: true },
                { name: "Perfect Score", desc: "100% on a final exam", icon: StarIcon, unlocked: true },
                { name: "Storyteller", desc: "Complete all A1 stories", icon: Trophy, unlocked: false },
                { name: "Fluent Echo", desc: "10 Shadowing sessions", icon: Target, unlocked: false },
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
          <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
            Continue Learning
          </h2>
          <div className="space-y-4">
            {STORIES.map((story) => {
              const isCompleted = story.id === 'the-new-neighbor'; // Mock completion
              return (
                <Card key={story.id} className={`overflow-hidden border-blue-100 ${isCompleted ? 'bg-green-50/20' : ''}`}>
                  <CardContent className="p-0 flex items-center gap-6 pr-6">
                    <div className="relative w-32 h-32 shrink-0">
                      <Image src={story.thumbnail} alt={story.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg">{story.title}</h3>
                        {isCompleted && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                            Completed
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">{story.description}</p>
                      <div className="flex items-center gap-4 pt-2">
                        <Link href={`/stories/${story.id}`}>
                          <Button size="sm" variant={isCompleted ? "outline" : "default"}>
                            {isCompleted ? "Retake Story" : "Resume Learning"}
                          </Button>
                        </Link>
                        <span className="text-xs text-muted-foreground">Level {story.level}</span>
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

function StarIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}