import { Sparkles, ArrowRight, Zap, Target, Trophy, CalendarDays } from "lucide-react";
import { aiInsights } from "../data/mockData";
import type { AIInsight } from "../data/mockData";

const typeConfig: Record<
  AIInsight["type"],
  { icon: typeof Sparkles; color: string; bg: string }
> = {
  recommendation: { icon: Sparkles, color: "text-accent-pink", bg: "bg-accent-pink/10" },
  trend: { icon: Zap, color: "text-accent-cyan", bg: "bg-accent-cyan/10" },
  milestone: { icon: Trophy, color: "text-amber-400", bg: "bg-amber-400/10" },
  schedule: { icon: CalendarDays, color: "text-accent-purple", bg: "bg-accent-purple/10" },
};

export function AIInsightsPanel() {
  return (
    <div className="glass-card flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-purple/30 to-accent-pink/30">
            <Sparkles className="h-4 w-4 text-accent-pink" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">AI Insights</h3>
            <p className="text-[11px] text-white/40">Powered by AniMind Engine</p>
          </div>
        </div>
        <button className="flex items-center gap-1 text-xs font-medium text-accent-purple transition-colors hover:text-accent-pink">
          View all
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {aiInsights.map((insight) => {
          const config = typeConfig[insight.type];
          const Icon = config.icon;
          return (
            <div
              key={insight.id}
              className="group cursor-pointer rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-accent-purple/20 hover:bg-white/[0.04]"
            >
              <div className="mb-2 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${config.bg}`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${config.color}`} />
                  </div>
                  <h4 className="text-sm font-medium">{insight.title}</h4>
                </div>
                <div className="flex items-center gap-1">
                  <Target className="h-3 w-3 text-white/20" />
                  <span className="text-[10px] font-mono text-white/30">
                    {insight.confidence}%
                  </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-white/45">{insight.description}</p>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-purple to-accent-pink transition-all duration-700 group-hover:brightness-125"
                  style={{ width: `${insight.confidence}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
