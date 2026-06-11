import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

interface TheorySectionProps {
  content: string;
  isRead: boolean;
  onMarkRead: () => void;
}

export function TheorySection({ content, isRead, onMarkRead }: TheorySectionProps) {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <div 
        className="prose prose-invert prose-blue max-w-none font-sans leading-relaxed text-muted-foreground"
        dangerouslySetInnerHTML={{ __html: content }}
      />
      
      <div className="mt-12 flex justify-center border-t border-border/50 pt-8">
        <Button 
          size="lg" 
          variant={isRead ? "secondary" : "default"}
          onClick={onMarkRead}
          disabled={isRead}
          className="font-mono w-full sm:w-auto"
        >
          {isRead ? (
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              Marked as Read
            </span>
          ) : (
            "Mark as Read (+10 XP)"
          )}
        </Button>
      </div>
    </div>
  );
}
