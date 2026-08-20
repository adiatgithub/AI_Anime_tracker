import { TrendingUp, TrendingDown, Minus, Tv, CheckCircle2, Bookmark, Clock } from "lucide-react";
import { stats } from "../data/mockData";

const icons = [Tv, CheckCircle2, Bookmark, Clock];
const gradients = [
  "from-accent-pink/20 to-accent-pink/5",
  "from-emerald-500/20 to-emerald-500/5",
  "from-accent-purple/20 to-accent-purple/5",
  "from-accent-cyan/20 to-accent-cyan/5",
];
const iconColors = ["text-accent-pink", "text-emerald-400", "text-accent-purple", "text-accent-cyan"];
const glows = ["glow-pink", "", "glow-purple", ""];

export function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        const Icon = icons[i];
        return (
          <div
            key={stat.label}
            className={`glass-card group relative overflow-hidden p-5 ${glows[i]}`}
          >
            <div
              className={`absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br ${gradients[i]} blur-2xl transition-transform duration-500 group-hover:scale-125`}
            />
            <div className="relative">
              <div className="mb-3 flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradients[i]}`}
                >
                  <Icon className={`h-5 w-5 ${iconColors[i]}`} />
                </div>
                <div className="flex items-center gap-1 text-xs">
                  {stat.trend === "up" && (
                    <TrendingUp className="h-3 w-3 text-emerald-400" />
                  )}
                  {stat.trend === "down" && (
                    <TrendingDown className="h-3 w-3 text-red-400" />
                  )}
                  {stat.trend === "neutral" && (
                    <Minus className="h-3 w-3 text-white/30" />
                  )}
                  <span
                    className={
                      stat.trend === "up"
                        ? "text-emerald-400"
                        : stat.trend === "down"
                          ? "text-red-400"
                          : "text-white/30"
                    }
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
              <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
              <p className="mt-1 text-sm text-white/40">{stat.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
