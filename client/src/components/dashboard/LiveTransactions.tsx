import { GlassCard } from "@/components/ui/glass-card";
import { StatusTag } from "@/components/ui/status-tag";
import { mockTransactions } from "@/data/mockData";

export default function LiveTransactions() {
  return (
    <GlassCard noPadding className="flex flex-col">
      <div className="p-5 border-b border-white/5 flex items-center justify-between bg-black/20">
        <div>
          <h3 className="text-base font-semibold text-white flex items-center gap-3 tracking-tight">
            Live Transactions
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-primary">Live</span>
            </div>
          </h3>
        </div>
        <button className="text-xs text-primary hover:text-primary/80 font-medium transition-colors border border-primary/20 px-3 py-1.5 rounded-md hover:bg-primary/10">
          View All
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="text-[11px] text-muted-foreground uppercase tracking-wider bg-black/40 border-b border-white/5">
            <tr>
              <th className="px-5 py-4 font-semibold">Txn ID</th>
              <th className="px-5 py-4 font-semibold">UPI ID</th>
              <th className="px-5 py-4 font-semibold">Bank</th>
              <th className="px-5 py-4 font-semibold text-right">Amount (₹)</th>
              <th className="px-5 py-4 font-semibold">Time</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold text-center">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {mockTransactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-white/[0.03] transition-colors group">
                <td className="px-5 py-4 font-mono text-muted-foreground group-hover:text-primary/80 transition-colors cursor-pointer">{txn.id}</td>
                <td className="px-5 py-4 text-foreground/90 font-medium">{txn.upiId}</td>
                <td className="px-5 py-4 text-muted-foreground">{txn.bank}</td>
                <td className="px-5 py-4 font-mono text-right font-semibold text-white drop-shadow-sm">
                  {txn.amount.toLocaleString('en-IN')}
                </td>
                <td className="px-5 py-4 text-muted-foreground font-mono text-xs">{txn.time}</td>
                <td className="px-5 py-4">
                  <StatusTag status={txn.status} />
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-center">
                    <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold border ${
                      txn.riskScore > 80 ? 'bg-destructive/10 text-destructive border-destructive/30 shadow-[0_0_10px_rgba(var(--destructive),0.2)]' :
                      txn.riskScore > 40 ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' :
                      'bg-success/10 text-success border-success/30'
                    }`}>
                      {txn.riskScore}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}