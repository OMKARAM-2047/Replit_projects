import { Bell, Search, Menu } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Header() {
  return (
    <header className="h-16 flex-shrink-0 border-b border-white/5 bg-card/60 backdrop-blur-2xl flex items-center justify-between px-4 md:px-6 sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-muted-foreground hover:text-white transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Environment Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-[0.2em] uppercase shadow-[0_0_10px_rgba(var(--primary),0.1)]">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_5px_rgba(var(--primary),0.8)]"></div>
          Production
        </div>

        {/* Search */}
        <div className="hidden lg:flex items-center relative ml-4">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3" />
          <input 
            type="text" 
            placeholder="Search Txn ID, UPI ID, or Bank..." 
            className="w-96 bg-black/20 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm font-medium text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/70 shadow-inner"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative p-2.5 text-muted-foreground hover:text-white transition-colors rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border border-background shadow-[0_0_8px_rgba(var(--destructive),0.8)]"></span>
        </button>
        
        <div className="h-6 w-px bg-white/10 mx-1"></div>

        <div className="flex items-center gap-3 cursor-pointer group hover:bg-white/5 p-1.5 pr-3 rounded-lg border border-transparent hover:border-white/10 transition-all">
          <Avatar className="w-9 h-9 border border-white/10 shadow-sm group-hover:border-primary/40 transition-colors">
            <AvatarImage src="https://i.pravatar.cc/150?u=admin" />
            <AvatarFallback className="bg-primary/20 text-primary font-bold">AD</AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-semibold leading-none text-white group-hover:text-primary transition-colors">Admin User</span>
            <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider mt-1">SysAdmin</span>
          </div>
        </div>
      </div>
    </header>
  );
}