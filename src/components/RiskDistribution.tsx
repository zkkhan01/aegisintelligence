import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";

interface RiskDistributionProps {
  data: {name: string;value: number;color: string;}[];
}

const RiskDistribution = ({ data }: RiskDistributionProps) => {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="border border-border bg-card p-5">
      
      <h3 className="text-xs tracking-brutal uppercase text-muted-foreground mb-4 font-sans font-extrabold">
        Risk Distribution
      </h3>
      <div className="gap-6 items-center justify-center flex flex-row">
        <div className="w-40 h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}>
                
                {data.map((entry, idx) =>
                <Cell key={idx} fill={entry.color} />
                )}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 0,
                  fontFamily: "JetBrains Mono",
                  fontSize: 12
                }} />
              
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2">
          {data.map((item) =>
          <div key={item.name} className="flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2" style={{ backgroundColor: item.color }} />
                <span className="text-foreground">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">{item.value}</span>
                <span className="text-muted-foreground/50">
                  ({Math.round(item.value / total * 100)}%)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>);

};

export default RiskDistribution;