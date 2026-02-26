import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Clock, AlertTriangle } from "lucide-react";

type StatusType = "success" | "failed" | "pending" | "warning" | "critical";

interface StatusTagProps {
  status: StatusType;
  showIcon?: boolean;
  className?: string;
}

export function StatusTag({ status, showIcon = true, className }: StatusTagProps) {
  const config = {
    success: { icon: CheckCircle2, class: "bg-success/10 text-success border-success/20 shadow-[0_0_10px_rgba(var(--success),0.1)]", text: "Success" },
    failed: { icon: XCircle, class: "bg-destructive/10 text-destructive border-destructive/20 shadow-[0_0_10px_rgba(var(--destructive),0.1)]", text: "Failed" },
    pending: { icon: Clock, class: "bg-amber-500/10 text-amber-500 border-amber-500/20", text: "Pending" },
    warning: { icon: Clock, class: "bg-amber-500/10 text-amber-500 border-amber-500/20", text: "Warning" },
    critical: { icon: AlertTriangle, class: "bg-destructive/20 text-destructive border-destructive/30 font-bold shadow-[0_0_15px_rgba(var(--destructive),0.2)]", text: "Critical" },
  };

  const { icon: Icon, class: tagClass, text } = config[status];

  return (
    <span className={cn("px-2.5 py-1 rounded-md text-[11px] uppercase tracking-wider font-semibold border flex items-center gap-1.5 w-fit", tagClass, className)}>
      {showIcon && <Icon className="w-3.5 h-3.5" />}
      {text}
    </span>
  );
}