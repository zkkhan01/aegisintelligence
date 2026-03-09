import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { terminalMessages } from "@/services/mockIntelligenceService";

interface AssessmentSequenceProps {
  target: string;
  onComplete: () => void;
}

const AssessmentSequence = ({ target, onComplete }: AssessmentSequenceProps) => {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < terminalMessages.length) {
        setLines((prev) => [...prev, terminalMessages[i]]);
        setProgress(((i + 1) / terminalMessages.length) * 100);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 600);
      }
    }, 280);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-3xl mx-auto px-4"
    >
      <div className="border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-secondary/50">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            <span className="font-mono text-xs text-muted-foreground tracking-brutal uppercase">
              Assessment Active
            </span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            TARGET: {target}
          </span>
        </div>

        {/* Terminal */}
        <div
          ref={scrollRef}
          className="bg-terminal-bg p-4 h-80 overflow-y-auto font-mono text-sm"
        >
          {lines.map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              className="terminal-glow leading-relaxed"
              style={{ color: "hsl(var(--terminal-text))" }}
            >
              {line}
            </motion.div>
          ))}
          <span
            className="inline-block w-2 h-4 animate-blink ml-1"
            style={{ backgroundColor: "hsl(var(--terminal-cursor))" }}
          />
        </div>

        {/* Progress */}
        <div className="border-t border-border bg-secondary/30 px-4 py-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-xs text-muted-foreground tracking-brutal uppercase">
              Progress
            </span>
            <span className="font-mono text-xs text-primary">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full h-1 bg-secondary overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AssessmentSequence;
