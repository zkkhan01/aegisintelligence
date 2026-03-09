import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";

interface RiskDistributionProps {
  data: { name: string; value: number; color: string }[];
}

const RiskDistribution = ({ data }: RiskDistributionProps) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  const critical = data.find((d) => d.name === "Critical")?.value || 0;
  const high = data.find((d) => d.name === "High")?.value || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="border border-border bg-card p-5 h-full flex flex-col"
    >
      <h3 className="text-xs tracking-brutal uppercase text-muted-foreground mb-5 font-sans font-extrabold">
        Risk Distribution
      </h3>

      {/* Chart centered */}
      <div className="flex items-center justify-center mb-5">
        <div className="relative w-44 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 0,
                  fontFamily: "monospace",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-mono text-2xl font-bold text-foreground">{total}</span>
            <span className="text-[9px] tracking-brutal uppercase text-muted-foreground font-sans font-bold">
              Total
            </span>
          </div>
        </div>
      </div>

      {/* Severity bars */}
      <div className="space-y-2.5 flex-1">
        {data.map((item) => {
          const pct = Math.round((item.value / total) * 100);
          return (
            <div key={item.name} className="group">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="font-mono text-xs text-foreground">{item.name}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {item.value} ({pct}%)
                </span>
              </div>
              <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary callout */}
      {(critical > 0 || high > 0) && (
        <div className="mt-4 pt-3 border-t border-border flex items-center gap-2">
          <ShieldAlert className="w-3.5 h-3.5 text-destructive" />
          <span className="font-mono text-[11px] text-muted-foreground">
            <span className="text-destructive font-semibold">{critical + high}</span> critical/high findings require immediate attention
          </span>
        </div>
      )}
    </motion.div>
  );
};

export default RiskDistribution;
