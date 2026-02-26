import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  LineChart, 
  ShieldAlert, 
  Activity, 
  TerminalSquare, 
  Settings 
} from "lucide-react";

export default function Sidebar() {
  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: ArrowRightLeft, label: "Transactions", active: false },
    { icon: LineChart, label: "Analytics", active: false },
    { icon: ShieldAlert, label: "Fraud Monitor", active: false, alert: true },
    { icon: Activity, label: "System Health", active: false },
    { icon: TerminalSquare, label: "Logs", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-white/5 bg-card/40 backdrop-blur-2xl hidden md:flex flex-col z-20 shadow-[4px_0_24px_rgba(0,0,0,0.2)] relative">
      {/* Subtle glow behind logo */}
      <div className="absolute top-0 left-0 w-full h-32 bg-primary/5 blur-[40px] pointer-events-none"></div>

      <div className="h-16 flex items-center px-6 border-b border-white/5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/30 to-primary/5 flex items-center justify-center border border-primary/40 shadow-[0_0_15px_rgba(var(--primary),0.3)]">
            <span className="text-primary font-bold text-lg leading-none tracking-tighter">U</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-white drop-shadow-sm">UPI<span className="text-primary opacity-90">Monitor</span></span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5 relative z-10 custom-scrollbar">
        <div className="text-[10px] font-bold text-muted-foreground/80 uppercase tracking-[0.2em] mb-4 px-2">
          Main Menu
        </div>
        {navItems.map((item, i) => (
          <button
            key={i}
            data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
              item.active 
                ? "bg-primary/10 text-white border border-primary/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_0_15px_rgba(var(--primary),0.15)]" 
                : "text-muted-foreground hover:bg-white/[0.04] hover:text-white border border-transparent"
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-4 h-4 ${item.active ? "text-primary drop-shadow-[0_0_5px_rgba(var(--primary),0.5)]" : "text-muted-foreground"}`} />
              <span className="tracking-wide">{item.label}</span>
            </div>
            {item.alert && (
              <span className="flex h-2 w-2 rounded-full bg-destructive shadow-[0_0_8px_rgba(var(--destructive),0.8)] animate-pulse"></span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-5 border-t border-white/5 relative z-10 bg-black/10">
        <div className="p-4 rounded-xl bg-gradient-to-br from-success/10 to-transparent border border-success/20 shadow-inner group cursor-pointer hover:bg-success/10 transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success shadow-[0_0_5px_rgba(var(--success),0.8)]"></span>
            </span>
            <h4 className="text-xs font-bold text-white tracking-wider uppercase">System Health</h4>
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-muted-foreground font-medium">API Latency</span>
            <span className="text-xs font-mono text-success font-bold drop-shadow-sm">24ms</span>
          </div>
          <div className="w-full bg-black/40 rounded-full h-1.5 mt-2 overflow-hidden border border-white/5">
            <div className="bg-success h-full rounded-full w-[15%] shadow-[0_0_10px_rgba(var(--success),0.8)] relative">
              <div className="absolute top-0 left-0 w-full h-full bg-white/20"></div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}