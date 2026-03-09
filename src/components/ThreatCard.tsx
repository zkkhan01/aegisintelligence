import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Terminal } from "lucide-react";
import type { Vulnerability } from "@/services/mockIntelligenceService";

const severityBadge: Record<string, string> = {
  CRITICAL: "badge-critical",
  HIGH: "badge-high",
  MEDIUM: "badge-medium",
  LOW: "badge-low",
  INFO: "badge-info",
};

interface ThreatCardProps {
  vulnerability: Vulnerability;
  index: number;
}

const ThreatCard = ({ vulnerability: v, index }: ThreatCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="border border-border bg-card"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-start justify-between p-4 text-left hover:bg-secondary/20 transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={severityBadge[v.severity]}>{v.severity}</span>
            <span className="font-mono text-[10px] text-muted-foreground">{v.id}</span>
            <span className="font-mono text-[10px] text-muted-foreground">CVSS {v.cvss}</span>
          </div>
          <h4 className="font-sans text-sm font-semibold text-foreground truncate">
            {v.title}
          </h4>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform mt-1 flex-shrink-0 ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4 border-t border-border pt-4">
              <div>
                <h5 className="font-mono text-[10px] tracking-brutal uppercase text-muted-foreground mb-1">
                  Description
                </h5>
                <p className="text-sm text-foreground/80 leading-relaxed">{v.description}</p>
              </div>

              <div>
                <h5 className="font-mono text-[10px] tracking-brutal uppercase text-muted-foreground mb-1">
                  Remediation Protocol
                </h5>
                <p className="text-sm text-foreground/80 leading-relaxed">{v.remediation}</p>
              </div>

              {v.references.length > 0 && (
                <div>
                  <h5 className="font-mono text-[10px] tracking-brutal uppercase text-muted-foreground mb-1">
                    Global References
                  </h5>
                  <div className="space-y-1">
                    {v.references.map((ref, i) => (
                      <p key={i} className="font-mono text-xs text-primary break-all">
                        {ref}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {v.exploitSteps && (
                <div>
                  <h5 className="font-mono text-[10px] tracking-brutal uppercase text-muted-foreground mb-2 flex items-center gap-1.5">
                    <Terminal className="w-3 h-3" /> Vector Trace
                  </h5>
                  <div className="bg-terminal-bg border border-border p-3 font-mono text-xs space-y-1">
                    {v.exploitSteps.map((step, i) => (
                      <div
                        key={i}
                        className="terminal-glow"
                        style={{ color: step.startsWith("→") ? "hsl(var(--primary))" : "hsl(var(--terminal-text))" }}
                      >
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ThreatCard;
