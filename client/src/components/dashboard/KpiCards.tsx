import { ArrowUpRight, ArrowDownRight, IndianRupee, Activity, AlertTriangle, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export default function KpiCards() {
  const kpis = [
    {
      title: "Total Transactions",
      value: "4.2M",
      change: "+12.5%",
      isPositive: true,
      icon: Activity,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      glow: "bg-blue-600"
    },
    {
      title: "Total Volume",
      value: "₹ 84.5Cr",
      change: "+8.2%",
      isPositive: true,
      icon: IndianRupee,
      color: "text-teal-400",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
      glow: "bg-teal-600"
    },
    {
      title: "Success Rate",
      value: "98.2%",
      change: "+0.4%",
      isPositive: true,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      glow: "bg-emerald-600"
    },
    {
      title: "Failed Transactions",
      value: "1.8%",
      change: "-0.2%",
      isPositive: true, 
      icon: AlertTriangle,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
      glow: "bg-rose-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {kpis.map((kpi, i) => (
        <GlassCard key={i} glowColor={kpi.glow} className="group hover:-translate-y-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-medium text-muted-foreground group-hover:text-white/80 transition-colors">{kpi.title}</h3>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.bg} ${kpi.border} border shadow-inner`}>
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
            </div>
          </div>
          
          <div className="flex flex-col gap-2 mt-auto">
            <span className="text-3xl font-bold font-mono tracking-tight text-white drop-shadow-sm">{kpi.value}</span>
            <div className="flex items-center gap-1.5">
              <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs font-semibold ${kpi.isPositive ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                {kpi.isPositive ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {kpi.change}
              </div>
              <span className="text-xs text-muted-foreground font-medium">vs yesterday</span>
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}