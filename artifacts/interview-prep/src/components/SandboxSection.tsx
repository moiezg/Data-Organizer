import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, RotateCcw, Eye, Play, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SandboxSectionProps {
  starterCode: string;
  solutionCode: string;
  onComplete: () => void;
  isCompleted: boolean;
}

interface ConsoleEntry {
  type: "log" | "error" | "warn" | "info";
  args: string[];
  ts: number;
}

export function SandboxSection({ starterCode, solutionCode, onComplete, isCompleted }: SandboxSectionProps) {
  const [code, setCode] = useState(starterCode);
  const [output, setOutput] = useState<ConsoleEntry[]>([]);
  const [hasRun, setHasRun] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [submitted, setSubmitted] = useState(isCompleted);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const runCode = useCallback(() => {
    setIsRunning(true);
    setOutput([]);

    const entries: ConsoleEntry[] = [];

    const html = `<!DOCTYPE html>
<html>
<head><script>
(function() {
  var _log = function(type, args) {
    window.parent.postMessage({ type: type, args: Array.from(args).map(function(a) {
      try { return typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a); } catch(e) { return String(a); }
    })}, '*');
  };
  console.log = function() { _log('log', arguments); };
  console.error = function() { _log('error', arguments); };
  console.warn = function() { _log('warn', arguments); };
  console.info = function() { _log('info', arguments); };
  window.onerror = function(msg, src, line) {
    _log('error', [msg + ' (line ' + line + ')']);
    return true;
  };
})();
<\/script></head>
<body><script>
(function() {
try {
${code}
} catch(e) {
  console.error(e.message || String(e));
}
})();
<\/script></body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const handleMessage = (event: MessageEvent) => {
      if (event.data && (event.data.type === "log" || event.data.type === "error" || event.data.type === "warn" || event.data.type === "info")) {
        entries.push({ type: event.data.type, args: event.data.args, ts: Date.now() });
        setOutput([...entries]);
      }
    };

    window.addEventListener("message", handleMessage);

    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.sandbox.add("allow-scripts");
    document.body.appendChild(iframe);
    iframe.src = url;

    setTimeout(() => {
      window.removeEventListener("message", handleMessage);
      document.body.removeChild(iframe);
      URL.revokeObjectURL(url);
      setIsRunning(false);
      setHasRun(true);
      if (entries.length === 0) {
        setOutput([{ type: "info", args: ["(no output — add console.log() calls to see results)"], ts: Date.now() }]);
      }
    }, 2500);
  }, [code]);

  const handleReset = () => {
    setCode(starterCode);
    setShowSolution(false);
    setOutput([]);
    setHasRun(false);
  };

  const handleShowSolution = () => {
    setCode(solutionCode);
    setShowSolution(true);
  };

  const handleSubmit = () => {
    if (hasRun || showSolution) {
      setSubmitted(true);
      onComplete();
    }
  };

  const handleTab = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newVal = code.substring(0, start) + "  " + code.substring(end);
      setCode(newVal);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  };

  const typeColors: Record<string, string> = {
    log: "text-cyan-300",
    error: "text-red-400",
    warn: "text-yellow-400",
    info: "text-blue-400",
  };

  return (
    <div className="py-4 space-y-4" data-testid="sandbox-section">
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm"
        >
          <CheckCircle className="w-4 h-4 flex-shrink-0" />
          <span>Exercise complete — +40 XP earned!</span>
        </motion.div>
      )}

      {showSolution && (
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-yellow-400 border-yellow-400/30 bg-yellow-400/10">
            Solution shown
          </Badge>
          <span className="text-xs text-muted-foreground">Study it, then reset to try yourself</span>
        </div>
      )}

      {/* Code Editor */}
      <div className="rounded-lg border border-border overflow-hidden" data-testid="code-editor">
        <div className="flex items-center justify-between px-3 py-2 bg-card/80 border-b border-border">
          <span className="text-xs font-mono text-muted-foreground">index.js</span>
          <Badge variant="outline" className="text-xs font-mono">JavaScript</Badge>
        </div>
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleTab}
          spellCheck={false}
          data-testid="code-textarea"
          className={cn(
            "w-full bg-[#0d1117] text-[#e6edf3] font-mono text-sm",
            "resize-none outline-none p-4 min-h-[320px]",
            "leading-relaxed selection:bg-cyan-500/30"
          )}
          style={{ tabSize: 2 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            data-testid="button-reset"
            className="gap-1.5 text-xs font-mono"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleShowSolution}
            data-testid="button-show-solution"
            disabled={showSolution}
            className="gap-1.5 text-xs font-mono"
          >
            <Eye className="w-3 h-3" />
            Show Solution
          </Button>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={runCode}
            disabled={isRunning}
            data-testid="button-run"
            className="gap-1.5 text-xs font-mono"
          >
            <Play className="w-3 h-3" />
            {isRunning ? "Running..." : "Run Code"}
          </Button>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={(!hasRun && !showSolution) || submitted}
            data-testid="button-submit"
            className="gap-1.5 text-xs font-mono bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Send className="w-3 h-3" />
            {submitted ? "Submitted" : "Submit Exercise"}
          </Button>
        </div>
      </div>

      {/* Console Output */}
      <div className="rounded-lg border border-border overflow-hidden" data-testid="console-output">
        <div className="flex items-center justify-between px-3 py-2 bg-card/80 border-b border-border">
          <span className="text-xs font-mono text-muted-foreground">Console Output</span>
          {output.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-5 px-2 text-xs text-muted-foreground"
              onClick={() => setOutput([])}
            >
              Clear
            </Button>
          )}
        </div>
        <div className="bg-[#0d1117] min-h-[160px] max-h-[280px] overflow-y-auto p-4 font-mono text-sm">
          <AnimatePresence mode="popLayout">
            {output.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-muted-foreground/50 text-xs"
              >
                {isRunning ? "Executing..." : "Press Run Code to see output here"}
              </motion.p>
            ) : (
              output.map((entry, i) => (
                <motion.div
                  key={entry.ts + "-" + i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={cn("flex gap-2 leading-relaxed", typeColors[entry.type])}
                >
                  <span className="text-muted-foreground/40 select-none text-xs mt-0.5">
                    {entry.type === "error" ? "✕" : entry.type === "warn" ? "!" : ">"}
                  </span>
                  <span className="break-all whitespace-pre-wrap">{entry.args.join(" ")}</span>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {!hasRun && !submitted && (
        <p className="text-xs text-muted-foreground text-center">
          Run your code at least once before submitting
        </p>
      )}
    </div>
  );
}
