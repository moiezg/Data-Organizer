import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QuizQuestion } from "@/data/topics";
import { motion, AnimatePresence } from "framer-motion";

interface QuizSectionProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

export function QuizSection({ questions, onComplete }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const question = questions[currentIndex];

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === question.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      const finalScore = Math.round(((score + (selectedAnswer === question.correctAnswer ? 1 : 0)) / questions.length) * 100);
      onComplete(finalScore);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-6">
        <h2 className="text-3xl font-mono text-primary">Quiz Complete</h2>
        <div className="text-6xl font-bold">{percentage}%</div>
        <p className="text-muted-foreground">{score} out of {questions.length} correct</p>
        <Button onClick={handleRetry} variant="outline" className="font-mono mt-4">Retry Quiz</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-6 flex justify-between items-center text-sm font-mono text-muted-foreground">
        <span>Question {currentIndex + 1} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>

      <Card className="p-6 bg-card border-border/50">
        <h3 className="text-xl mb-6">{question.question}</h3>
        
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctAnswer;
            
            let btnClass = "w-full justify-start text-left h-auto py-4 px-6 whitespace-normal font-mono text-sm ";
            if (!isAnswered) {
              btnClass += "hover:bg-accent/50 bg-secondary/50";
            } else if (isCorrect) {
              btnClass += "bg-green-500/20 text-green-400 border-green-500/50 border";
            } else if (isSelected && !isCorrect) {
              btnClass += "bg-red-500/20 text-red-400 border-red-500/50 border";
            } else {
              btnClass += "bg-secondary/20 opacity-50";
            }

            return (
              <Button
                key={index}
                variant="ghost"
                className={btnClass}
                onClick={() => handleSelect(index)}
                disabled={isAnswered}
              >
                <span className="mr-4 opacity-50">{String.fromCharCode(65 + index)}.</span>
                {option}
              </Button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-6 pt-6 border-t border-border/50"
            >
              <p className="text-sm text-muted-foreground mb-4">
                <strong className={selectedAnswer === question.correctAnswer ? "text-green-400" : "text-red-400"}>
                  {selectedAnswer === question.correctAnswer ? "Correct! " : "Incorrect. "}
                </strong>
                {question.explanation}
              </p>
              <Button onClick={handleNext} className="w-full font-mono">
                {currentIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
