import { useProgressStore } from "@/store/useProgressStore";
import { TopicCard } from "@/components/TopicCard";
import { topics } from "@/data/topics";
import { Progress } from "@/components/ui/progress";
import { Trophy, Terminal, Award, Zap, Code2, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ACHIEVEMENT_DEF = [
  { id: 'first_topic', name: "First Blood", desc: "Complete your first topic", icon: Terminal },
  { id: 'speed_learner', name: "Speed Learner", desc: "Complete 5 topics", icon: Zap },
  { id: 'concurrent_expert', name: "Concurrent Expert", desc: "Complete all 14 topics", icon: Trophy },
  { id: 'quiz_master', name: "Quiz Master", desc: "Get 100% on 3 quizzes", icon: Star },
  { id: 'xp_500', name: "XP 500", desc: "Reach 500 XP", icon: Code2 },
  { id: 'xp_1000', name: "XP 1000", desc: "Reach 1000 XP", icon: Award },
];

export default function Dashboard() {
  const { xp, completedTopics, topicProgress, quizScores, achievements } = useProgressStore();

  const progressPercentage = (completedTopics.length / topics.length) * 100;

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-primary" />
            <h1 className="font-mono font-bold text-lg tracking-tight">ConcurrentAcademy</h1>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="font-mono text-sm px-3 py-1 bg-primary/10 text-primary border-primary/20">
              {xp} XP
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        
        <section className="space-y-4">
          <div className="flex justify-between items-end font-mono text-sm">
            <h2 className="text-muted-foreground uppercase tracking-widest">Global Progress</h2>
            <span className="text-primary">{completedTopics.length} / {topics.length} completed</span>
          </div>
          <Progress value={progressPercentage} className="h-2 bg-secondary" />
        </section>

        <section>
          <h2 className="font-mono text-xl font-bold mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" /> 
            Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {ACHIEVEMENT_DEF.map(ach => {
              const isUnlocked = achievements.includes(ach.id);
              const Icon = ach.icon;
              return (
                <div key={ach.id} className={`p-4 rounded-lg border flex flex-col items-center text-center gap-3 transition-all ${isUnlocked ? 'border-primary/50 bg-primary/5 shadow-[0_0_15px_rgba(var(--primary),0.1)]' : 'border-border/50 bg-secondary/20 opacity-50 grayscale'}`}>
                  <div className={`p-3 rounded-full ${isUnlocked ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-bold">{ach.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{ach.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section>
          <h2 className="font-mono text-xl font-bold mb-6">Curriculum</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map(topic => (
              <TopicCard
                key={topic.id}
                id={topic.id}
                title={topic.title}
                difficulty={topic.difficulty}
                progress={topicProgress[topic.id] || { theoryRead: false, quizDone: false, sandboxDone: false }}
                quizScore={quizScores[topic.id]}
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
