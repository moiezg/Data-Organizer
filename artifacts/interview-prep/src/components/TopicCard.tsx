import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle } from "lucide-react";
import { Link } from "wouter";

interface TopicCardProps {
  id: string;
  title: string;
  difficulty: string;
  progress: {
    theoryRead: boolean;
    quizDone: boolean;
    sandboxDone: boolean;
  };
  quizScore?: number;
}

export function TopicCard({ id, title, difficulty, progress, quizScore }: TopicCardProps) {
  const isCompleted = progress.theoryRead && progress.quizDone && progress.sandboxDone;
  
  const difficultyColors = {
    Easy: "bg-green-500/10 text-green-500",
    Medium: "bg-yellow-500/10 text-yellow-500",
    Hard: "bg-red-500/10 text-red-500",
  };

  const getStatus = () => {
    if (isCompleted) return "✓ Complete";
    if (progress.theoryRead || progress.quizDone || progress.sandboxDone) return "Continue";
    return "Start";
  };

  return (
    <Card className="flex flex-col border-border/50 bg-card hover:bg-accent/10 transition-colors h-full">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="text-lg leading-tight font-mono">{title}</CardTitle>
          <Badge variant="outline" className={difficultyColors[difficulty as keyof typeof difficultyColors]}>
            {difficulty}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            {progress.theoryRead ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <Circle className="w-4 h-4" />}
            <span>Theory</span>
          </div>
          <div className="flex items-center gap-2">
            {progress.quizDone ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <Circle className="w-4 h-4" />}
            <span>Quiz {quizScore !== undefined && <span className="text-xs text-primary">({quizScore}%)</span>}</span>
          </div>
          <div className="flex items-center gap-2">
            {progress.sandboxDone ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <Circle className="w-4 h-4" />}
            <span>Challenge</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t border-border/50">
        <Link href={`/topic/${id}`} className="w-full">
          <Button variant={isCompleted ? "secondary" : "default"} className="w-full font-mono">
            {getStatus()}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
