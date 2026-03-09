import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Globe,
  Server,
  Network,
  Clock,
  Moon,
  Sun,
  RotateCcw,
  Download } from
"lucide-react";
import aegisLogo from "@/assets/aegis-logo.jpeg";
import type { AssessmentResult } from "@/services/mockIntelligenceService";
import RiskDistribution from "./RiskDistribution";
import VulnerabilityTable from "./VulnerabilityTable";
import ThreatCard from "./ThreatCard";
import NetworkTopology from "./NetworkTopology";

interface DashboardProps {
  data: AssessmentResult;
  onReset: () => void;
}

const Dashboard = ({ data, onReset }: DashboardProps) => {
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  );
  const [exporting, setExporting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
  };

  const handleExportPdf = useCallback(async () => {
    if (!reportRef.current || exporting) return;
    setExporting(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: getComputedStyle(document.documentElement).getPropertyValue("--background")
          ? undefined
          : "#0a0a0a",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width, canvas.height],
      });
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`aegis-report-${data.target}-${Date.now()}.pdf`);
    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      setExporting(false);
    }
  }, [data.target, exporting]);

  const statItems = [
  { label: "Subdomains", value: data.stats.subdomains, icon: Globe },
  { label: "Open Ports", value: data.stats.openPorts, icon: Server },
  { label: "Services", value: data.stats.services, icon: Network },
  { label: "Endpoints", value: data.stats.endpoints, icon: AlertTriangle }];



  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background">
      
      {/* Top Bar */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <img src={aegisLogo} alt="Aegis Intelligence" className="w-8 h-8 object-contain" />
            <span className="tracking-wider-brutal uppercase text-muted-foreground font-sans font-extrabold text-sm">
              Aegis Intelligence
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 border border-border hover:bg-secondary/50 transition-colors"
              title="Toggle theme">
              
              {isDark ? <Sun className="w-3.5 h-3.5 text-muted-foreground" /> : <Moon className="w-3.5 h-3.5 text-muted-foreground" />}
            </button>
            <button
              onClick={handleExportPdf}
              disabled={exporting}
              className="items-center gap-1.5 px-3 py-2 border border-border text-[10px] tracking-brutal uppercase text-muted-foreground hover:bg-secondary/50 transition-colors flex flex-row font-sans font-extrabold disabled:opacity-50"
              title="Export PDF">
              
              <Download className="w-3 h-3" />
              {exporting ? "Exporting..." : "Export PDF"}
            </button>
            <button
              onClick={onReset}
              className="items-center gap-1.5 px-3 py-2 border border-border text-[10px] tracking-brutal uppercase text-muted-foreground hover:bg-secondary/50 transition-colors flex flex-row font-sans font-extrabold">
              
              <RotateCcw className="w-3 h-3" />
              New Scan
            </button>
          </div>
        </div>
      </header>

      <div ref={reportRef} className="container py-6 space-y-6">
        {/* Meta Bar */}
        <motion.div
          className="animate-slam-in flex flex-col md:flex-row md:items-center justify-between gap-4 border border-border bg-card p-4">
          
          <div>
            <p className="text-[10px] tracking-brutal uppercase text-muted-foreground mb-1 font-bold font-sans">
              Assessment Report
            </p>
            <p className="font-mono text-lg text-foreground font-semibold">{data.target}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3 h-3" /> {data.duration}
            </span>
            <span>{new Date(data.timestamp).toLocaleString()}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] tracking-brutal uppercase">Risk Score</span>
              <span className="px-2 py-0.5 bg-destructive/15 text-destructive border border-destructive/30 font-bold text-sm tabular-nums">
                {data.riskScore}/100
              </span>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {statItems.map((stat, i) =>
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="bg-card p-4 flex items-center gap-3">
            
              <stat.icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
              <div>
                <p className="font-mono text-xl font-bold text-foreground tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[10px] tracking-brutal uppercase text-muted-foreground font-sans font-bold">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2">
            <RiskDistribution data={data.riskDistribution} />
          </div>
          <div className="lg:col-span-3">
            <VulnerabilityTable vulnerabilities={data.vulnerabilities} />
          </div>
        </div>

        {/* Network Topology */}
        <NetworkTopology nodes={data.networkNodes} edges={data.networkEdges} />

        {/* Threat Cards */}
        <div>
          <h3 className="text-xs tracking-brutal uppercase text-muted-foreground mb-4 font-extrabold font-sans">
            Vulnerability Intelligence
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.vulnerabilities.map((v, i) =>
            <ThreatCard key={v.id} vulnerability={v} index={i} />
            )}
          </div>
        </div>
      </div>
    </motion.div>);

};

export default Dashboard;