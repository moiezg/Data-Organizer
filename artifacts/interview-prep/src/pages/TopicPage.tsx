import { useRoute, Link } from "wouter";
import { topics } from "@/data/topics";
import { useProgressStore } from "@/store/useProgressStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TheorySection } from "@/components/TheorySection";
import { QuizSection } from "@/components/QuizSection";
import { SandboxSection } from "@/components/SandboxSection";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TopicPage() {
  const [, params] = useRoute("/topic/:id");
  const topicId = params?.id;
  const topicIndex = topics.findIndex(t => t.id === topicId);
  const topic = topics[topicIndex];
  
  const { topicProgress, markTheoryRead, submitQuiz, markSandboxDone } = useProgressStore();

  if (!topic) return <div>Topic not found</div>;

  const progress = topicProgress[topic.id] || { theoryRead: false, quizDone: false, sandboxDone: false };
  const prevTopic = topicIndex > 0 ? topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < topics.length - 1 ? topics[topicIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center gap-4 text-sm font-mono">
          <Link href="/">
            <a className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" /> Dashboard
            </a>
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-bold">{topic.title}</span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-mono tracking-tight mb-2">{topic.title}</h1>
          <p className="text-muted-foreground">{topic.description}</p>
        </div>

        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-secondary/50 p-1">
            <TabsTrigger value="theory" className="font-mono text-sm data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
              1. Theory {progress.theoryRead && "✓"}
            </TabsTrigger>
            <TabsTrigger value="quiz" className="font-mono text-sm data-[state=active]:bg-primary/20 data-[state=active]:text-primary" disabled={!progress.theoryRead}>
              2. Quiz {progress.quizDone && "✓"}
            </TabsTrigger>
            <TabsTrigger value="sandbox" className="font-mono text-sm data-[state=active]:bg-primary/20 data-[state=active]:text-primary" disabled={!progress.theoryRead}>
              3. Sandbox {progress.sandboxDone && "✓"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="theory" className="animate-in fade-in-50 duration-500">
            <TheorySection 
              content={topic.theory} 
              isRead={progress.theoryRead}
              onMarkRead={() => markTheoryRead(topic.id)}
            />
          </TabsContent>

          <TabsContent value="quiz" className="animate-in fade-in-50 duration-500">
            <QuizSection 
              questions={topic.quiz}
              onComplete={(score) => submitQuiz(topic.id, score)}
            />
          </TabsContent>

          <TabsContent value="sandbox" className="animate-in fade-in-50 duration-500">
            <SandboxSection 
              starterCode={topic.sandbox.starterCode}
              solutionCode={topic.sandbox.solutionCode}
              onComplete={() => markSandboxDone(topic.id)}
            />
          </TabsContent>
        </Tabs>

        <div className="mt-16 pt-8 border-t border-border/50 flex justify-between items-center pb-12">
          {prevTopic ? (
            <Link href={`/topic/${prevTopic.id}`}>
              <Button variant="ghost" className="font-mono text-muted-foreground hover:text-foreground">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous: {prevTopic.title}
              </Button>
            </Link>
          ) : <div></div>}

          {nextTopic && (
            <Link href={`/topic/${nextTopic.id}`}>
              <Button variant="ghost" className="font-mono text-muted-foreground hover:text-foreground">
                Next: {nextTopic.title}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
