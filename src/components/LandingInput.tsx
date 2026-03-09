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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 bg-background">
      
      {/* Logo with shimmer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative mb-8 overflow-hidden rounded-sm">
        
        <img
          src={aegisLogo}
          alt="Aegis Intelligence"
          className="w-40 h-40 md:w-52 md:h-52 object-contain relative z-10" />
        
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background: "linear-gradient(105deg, transparent 40%, hsla(0,0%,100%,0.15) 45%, hsla(0,0%,100%,0.3) 50%, hsla(0,0%,100%,0.15) 55%, transparent 60%)"
          }} />
        
      </motion.div>

      {/* Title underneath */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="font-display text-2xl tracking-wider-brutal uppercase mb-4 font-bold md:text-5xl text-secondary-foreground">
        
        Aegis Intelligence
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="font-mono text-xs md:text-sm text-muted-foreground mb-16 tracking-wide">
        Advanced Threat Assessment &amp; Attack Surface Analysis
      </motion.p>

      {/* Input */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}>
          
          <label className="block text-[10px] tracking-brutal uppercase text-muted-foreground mb-3 font-mono">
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
              className="flex-1 bg-card px-4 py-3.5 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
            
            <button
              type="submit"
              disabled={!target.trim()}
              className="px-6 py-3.5 bg-primary text-primary-foreground text-xs tracking-brutal uppercase hover:bg-primary/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed whitespace-nowrap font-sans font-extrabold">
              
              Initiate Assessment
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.4 }}
          className="mt-6 flex items-center justify-center gap-6 font-mono text-[10px] text-muted-foreground">
          
          <span className="font-mono">47 SCAN MODULES</span>
          <span className="w-px h-3 bg-border" />
          <span className="font-mono">AEGIS SYSTEMS - ZK v2026.3</span>
          <span className="w-px h-3 bg-border" />
          <span className="font-mono">ZERO-DAY INTEL</span>
        </motion.div>
      </form>
    </motion.div>);

};

export default LandingInput;