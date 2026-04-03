import { Search, Bell, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const LogoMark = () => (
  <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#5C59E8] shadow-sm">
    <span className="font-bold text-[15px] leading-none text-white">A</span>
  </div>
);

const TopBar = () => {
  return (
    <header className="h-14 shrink-0 bg-nav-dark px-4 flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-nav-dark-foreground font-semibold text-[17px] tracking-tight">Worcspace</span>
        </div>
        <button
          type="button"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-workspace-pill px-3 py-1.5 text-xs font-medium text-nav-dark-foreground transition hover:bg-workspace-pill/90"
        >
          Worcspace 1
          <ChevronDown className="h-3.5 w-3.5 opacity-90" strokeWidth={2.5} />
        </button>
      </div>

      <div className="flex flex-1 justify-center px-2 max-w-xl mx-auto">
        <div className="relative w-full">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
          <input
            type="search"
            placeholder="Search..."
            className="h-9 w-full rounded-lg border-0 bg-white/10 pl-9 pr-14 text-sm text-nav-dark-foreground placeholder:text-white/45 outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-primary/50"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-white/20 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-white/50">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-5">
        <button type="button" className="text-nav-dark-foreground/90 hover:text-nav-dark-foreground" aria-label="Notifications">
          <Bell className="h-5 w-5" strokeWidth={1.75} />
        </button>
        <Avatar className="h-9 w-9 border border-white/10">
          <AvatarFallback className="bg-[#E8E4FF] text-[13px] font-semibold text-[#3D3780]">GK</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};

export default TopBar;
