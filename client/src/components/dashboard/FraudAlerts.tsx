import { ShieldAlert, AlertTriangle, Fingerprint, Activity, ChevronRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { mockAlerts } from "@/data/mockData";

export default function FraudAlerts() {
  return (
    <GlassCard noPadding className="flex flex-col h-full border-destructive/20 relative">
      {/* Subtle red glow for fraud panel */}
      <div className="absolute top-0 right-0 w-full h-40 bg-destructive/10 blur-[60px] pointer-events-none"></div>
      
      <div className="p-5 border-b border-white/5 flex items-center justify-between relative z-10 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-destructive/10 border border-destructive/30 flex items-center justify-center shadow-[0_0_15px_rgba(var(--destructive),0.2)]">
            <ShieldAlert className="w-5 h-5 text-destructive" />
          </div>
          <h3 className="text-base font-semibold text-white tracking-tight">Fraud Detection</h3>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-destructive/20 text-destructive border border-destructive/30 text-xs font-bold animate-pulse">
          4 Active
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4 relative z-10 custom-scrollbar">
        {mockAlerts.map((alert) => (
          <div key={alert.id} className="group p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                {alert.type === 'critical' ? (
                  <AlertTriangle className="w-4 h-4 text-destructive drop-shadow-[0_0_5px_rgba(var(--destructive),0.5)]" />
                ) : (
                  <Activity className="w-4 h-4 text-amber-500" />
                )}
                <span className="text-sm font-semibold text-white tracking-tight">{alert.title}</span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono font-bold border ${
                alert.risk > 80 ? 'bg-destructive/20 text-destructive border-destructive/40 shadow-[0_0_10px_rgba(var(--destructive),0.2)]' :
                'bg-amber-500/20 text-amber-500 border-amber-500/40'
              }`}>
                Risk {alert.risk}
              </span>
            </div>
            
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              {alert.desc}
            </p>
            
            <div className="flex items-center justify-between text-xs mb-4">
              <div className="flex items-center gap-1.5 text-muted-foreground font-mono bg-white/5 px-2 py-1 rounded">
                <Fingerprint className="w-3 h-3" />
                {alert.upiId}
              </div>
              <span className="text-muted-foreground/60 font-medium">{alert.time}</span>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-white/5">
              <button 
                data-testid={`button-investigate-${alert.id}`} 
                className="flex-1 py-2 text-xs font-semibold rounded-md bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10 hover:border-white/20"
              >
                Investigate
              </button>
              {alert.type === 'critical' && (
                <button 
                  data-testid={`button-block-${alert.id}`} 
                  className="flex-1 py-2 text-xs font-semibold rounded-md bg-destructive/90 hover:bg-destructive text-white transition-all shadow-[0_4px_10px_rgba(var(--destructive),0.3)] hover:shadow-[0_4px_15px_rgba(var(--destructive),0.4)] hover:-translate-y-0.5"
                >
                  Block UPI
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-white/5 relative z-10 bg-black/30 backdrop-blur-md">
        <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors py-2 rounded-md hover:bg-white/5">
          View All Security Alerts <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </GlassCard>
  );
}