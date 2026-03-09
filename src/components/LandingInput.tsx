import { useState } from "react";
import { motion } from "framer-motion";
import { Crosshair } from "lucide-react";
import aegisLogo from "@/assets/aegis-logo.jpeg";

interface LandingInputProps {
  onSubmit: (target: string) => void;
}

const LandingInput = ({ onSubmit }: LandingInputProps) => {
  const [target, setTarget] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (target.trim()) onSubmit(target.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center min-h-screen px-4 grid-brutalist"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-8 flex items-center gap-3"
      >
        <img src={aegisLogo} alt="Aegis Intelligence" className="w-20 h-20 object-contain" />
        <h1 className="text-sm font-mono tracking-wider-brutal uppercase text-muted-foreground">
          Aegis Intelligence
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-5xl md:text-7xl font-sans font-black tracking-tight text-foreground mb-2 text-center leading-none"
      >
        CYBER ASSESSMENT
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-5xl md:text-7xl font-sans font-black tracking-tight text-primary mb-12 text-center leading-none"
      >
        PLATFORM
      </motion.p>

      <form onSubmit={handleSubmit} className="w-full max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4 }}
        >
          <label className="block font-mono text-xs tracking-brutal uppercase text-muted-foreground mb-3">
            Target Vector
          </label>
          <div className="flex gap-0 border border-border focus-within:border-primary transition-colors">
            <div className="flex items-center px-3 bg-secondary/50 border-r border-border">
              <Crosshair className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <input
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="e.g. 192.168.1.1 or example.com"
              className="flex-1 bg-card px-4 py-3.5 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              disabled={!target.trim()}
              className="px-6 py-3.5 bg-primary text-primary-foreground font-mono text-xs tracking-brutal uppercase hover:bg-primary/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed whitespace-nowrap"
            >
              Initiate Assessment
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.4 }}
          className="mt-6 flex items-center justify-center gap-6 font-mono text-xs text-muted-foreground"
        >
          <span>47 SCAN MODULES</span>
          <span className="w-px h-3 bg-border" />
          <span>CVE DATABASE v2024.3</span>
          <span className="w-px h-3 bg-border" />
          <span>ZERO-DAY INTEL</span>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default LandingInput;
