import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import LandingInput from "@/components/LandingInput";
import AssessmentSequence from "@/components/AssessmentSequence";
import Dashboard from "@/components/Dashboard";
import { generateMockAssessment, type AssessmentResult } from "@/services/mockIntelligenceService";

type Phase = "landing" | "scanning" | "dashboard";

const Index = () => {
  const [phase, setPhase] = useState<Phase>("landing");
  const [target, setTarget] = useState("");
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const handleSubmit = (t: string) => {
    setTarget(t);
    setPhase("scanning");
  };

  const handleScanComplete = useCallback(() => {
    setResult(generateMockAssessment(target));
    setPhase("dashboard");
  }, [target]);

  const handleReset = () => {
    setPhase("landing");
    setTarget("");
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {phase === "landing" && <LandingInput key="landing" onSubmit={handleSubmit} />}
        {phase === "scanning" && (
          <div key="scanning" className="flex items-center justify-center min-h-screen">
            <AssessmentSequence target={target} onComplete={handleScanComplete} />
          </div>
        )}
        {phase === "dashboard" && result && (
          <Dashboard key="dashboard" data={result} onReset={handleReset} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
