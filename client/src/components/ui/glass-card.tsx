import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  noPadding?: boolean;
}

export function GlassCard({ children, className, glowColor, noPadding = false }: GlassCardProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-card/60 backdrop-blur-xl border border-white/5 shadow-2xl transition-all duration-300", className)}>
      {glowColor && (
        <div className={cn("absolute -right-20 -top-20 w-48 h-48 blur-[80px] rounded-full opacity-30 pointer-events-none transition-opacity duration-500", glowColor)} />
      )}
      <div className={cn("relative z-10 h-full flex flex-col", !noPadding && "p-5")}>
        {children}
      </div>
    </div>
  );
}