import {
  LayoutDashboard,
  Library,
  Sparkles,
  Calendar,
  BarChart3,
  Settings,
  Heart,
  Compass,
  Bell,
  Search,
  Plus,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Library, label: "My Library", active: false },
  { icon: Sparkles, label: "AI Discover", active: false, badge: "New" },
  { icon: Compass, label: "Explore", active: false },
  { icon: Calendar, label: "Schedule", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Heart, label: "Favorites", active: false },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/5 bg-surface-raised/80 backdrop-blur-2xl">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-pink to-accent-purple glow-pink">
          <Sparkles className="h-5 w-5 text-white" />
          <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent-cyan animate-pulse" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">AniMind</h1>
          <p className="text-[10px] font-medium uppercase tracking-widest text-white/40">
            AI Tracker
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
              item.active
                ? "bg-gradient-to-r from-accent-purple/20 to-accent-pink/10 text-white shadow-lg shadow-accent-purple/5"
                : "text-white/50 hover:bg-white/5 hover:text-white/80"
            }`}
          >
            <item.icon
              className={`h-[18px] w-[18px] ${
                item.active ? "text-accent-pink" : "text-white/40 group-hover:text-white/60"
              }`}
            />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <span className="rounded-full bg-accent-pink/20 px-2 py-0.5 text-[10px] font-semibold text-accent-pink">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* AI Status */}
      <div className="mx-3 mb-3 rounded-xl border border-accent-purple/20 bg-gradient-to-br from-accent-purple/10 to-accent-pink/5 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-white/70">AI Engine Active</span>
        </div>
        <p className="text-[11px] leading-relaxed text-white/40">
          Learning your taste from 87 completed series
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent-purple to-accent-pink"
            style={{ width: "78%" }}
          />
        </div>
        <p className="mt-1.5 text-[10px] text-white/30">Profile accuracy: 78%</p>
      </div>

      {/* Settings */}
      <div className="border-t border-white/5 p-3">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white/80">
          <Settings className="h-[18px] w-[18px]" />
          Settings
        </button>
      </div>
    </aside>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/5 bg-surface/80 px-8 py-4 backdrop-blur-xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Welcome back, <span className="gradient-text">Otaku</span>
        </h2>
        <p className="mt-0.5 text-sm text-white/40">
          Your AI has 4 new insights for you today
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search anime, genres..."
            className="w-72 rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-accent-purple/40 focus:bg-white/[0.07] focus:ring-1 focus:ring-accent-purple/20"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-white/30">
            ⌘K
          </kbd>
        </div>

        {/* Add button */}
        <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-pink to-accent-purple px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent-pink/20 transition-all hover:shadow-accent-pink/30 hover:brightness-110">
          <Plus className="h-4 w-4" />
          Add Anime
        </button>

        {/* Notifications */}
        <button className="relative rounded-xl border border-white/10 bg-white/5 p-2.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent-pink text-[9px] font-bold text-white">
            3
          </span>
        </button>

        {/* Avatar */}
        <button className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-3 transition-colors hover:bg-white/10">
          <div className="h-8 w-8 overflow-hidden rounded-lg bg-gradient-to-br from-accent-cyan to-accent-purple">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=anime"
              alt="Avatar"
              className="h-full w-full"
            />
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-white/40" />
        </button>
      </div>
    </header>
  );
}
