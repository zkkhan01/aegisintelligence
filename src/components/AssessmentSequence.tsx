import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { terminalMessages } from "@/services/mockIntelligenceService";

interface AssessmentSequenceProps {
  target: string;
  onComplete: () => void;
}

const useTerminalClick = () => {
  const ctxRef = useRef<AudioContext | null>(null);

  const play = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    const ctx = ctxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "square";
    osc.frequency.setValueAtTime(800 + Math.random() * 400, ctx.currentTime);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.06);
  }, []);

  return play;
};

const AssessmentSequence = ({ target, onComplete }: AssessmentSequenceProps) => {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const playClick = useTerminalClick();

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < terminalMessages.length) {
        const msg = terminalMessages[i];
        const currentIndex = i;
        setLines((prev) => [...prev, msg]);
        setProgress(((currentIndex + 1) / terminalMessages.length) * 100);
        playClick();
        i++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 600);
      }
    }, 280);
    return () => clearInterval(interval);
  }, [onComplete, playClick]);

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
        {lines.map((line, idx) => {
            const getColor = (l: string) => {
              if (l.startsWith("[SYS]")) return "#a78bfa";
              if (l.startsWith("[NET]")) return "#38bdf8";
              if (l.startsWith("[RECON]")) return "#34d399";
              if (l.startsWith("[SCAN]")) return "#facc15";
              if (l.startsWith("[ENUM]")) return "#fb923c";
              if (l.startsWith("[VULN]")) return "#f87171";
              if (l.startsWith("[EXPL]")) return "#ff6b6b";
              if (l.startsWith("[INTEL]")) return "#c084fc";
              return "hsl(var(--terminal-text))";
            };
            const tag = line.match(/^\[([A-Z]+)\]/)?.[0] || "";
            const rest = tag ? line.slice(tag.length) : line;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className="terminal-glow leading-relaxed"
                style={{ color: "hsl(var(--terminal-text))" }}
              >
                <span style={{ color: getColor(line), fontWeight: 600 }}>{tag}</span>
                {rest}
              </motion.div>
            );
          })}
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
