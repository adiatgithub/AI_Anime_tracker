import type { ReactElement } from "react";
import { weeklyActivity, genreDistribution } from "../data/mockData";

export function ActivityChart() {
  const maxEpisodes = Math.max(...weeklyActivity.map((d) => d.episodes));

  return (
    <div className="glass-card p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">Weekly Activity</h3>
          <p className="text-[11px] text-white/40">Episodes watched per day</p>
        </div>
        <div className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-mono text-white/50">
          29 eps
        </div>
      </div>

      <div className="flex items-end justify-between gap-2" style={{ height: 120 }}>
        {weeklyActivity.map((day) => {
          const height = (day.episodes / maxEpisodes) * 100;
          const isHighest = day.episodes === maxEpisodes;
          return (
            <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-[10px] font-mono text-white/30">{day.episodes}</span>
              <div className="relative w-full flex-1">
                <div
                  className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-700 ${
                    isHighest
                      ? "bg-gradient-to-t from-accent-pink to-accent-purple shadow-lg shadow-accent-pink/20"
                      : "bg-gradient-to-t from-white/10 to-white/5"
                  }`}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span
                className={`text-[11px] font-medium ${
                  isHighest ? "text-accent-pink" : "text-white/30"
                }`}
              >
                {day.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function GenreChart() {
  return (
    <div className="glass-card p-5">
      <div className="mb-5">
        <h3 className="text-sm font-semibold">Genre Breakdown</h3>
        <p className="text-[11px] text-white/40">Your viewing preferences</p>
      </div>

      {/* Donut visualization */}
      <div className="mb-5 flex items-center justify-center">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
            {genreDistribution.reduce(
              (acc, item, i) => {
                const offset = acc.offset;
                const dashArray = `${item.percent} ${100 - item.percent}`;
                acc.elements.push(
                  <circle
                    key={item.genre}
                    cx="18"
                    cy="18"
                    r="15.915"
                    fill="none"
                    stroke={item.color}
                    strokeWidth="3"
                    strokeDasharray={dashArray}
                    strokeDashoffset={String(-offset)}
                    className="transition-all duration-700"
                    opacity={0.85}
                  />
                );
                acc.offset += item.percent;
                return acc;
              },
              { elements: [] as ReactElement[], offset: 0 }
            ).elements}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold">5</span>
            <span className="text-[10px] text-white/40">Genres</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2">
        {genreDistribution.map((item) => (
          <div key={item.genre} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-white/60">{item.genre}</span>
            </div>
            <span className="text-xs font-mono text-white/40">{item.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CurrentlyAiring() {
  const airing = [
    { title: "Solo Leveling S2", ep: "Ep 8", time: "In 2 days", hot: true },
    { title: "Dandadan", ep: "Ep 6", time: "Tomorrow", hot: false },
    { title: "Blue Lock S2", ep: "Ep 12", time: "In 3 days", hot: false },
  ];

  return (
    <div className="glass-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">Upcoming Episodes</h3>
        <p className="text-[11px] text-white/40">From your watchlist</p>
      </div>
      <div className="space-y-3">
        {airing.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
          >
            <div className="flex items-center gap-3">
              {item.hot && (
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent-pink/20 text-[10px]">
                  🔥
                </span>
              )}
              <div>
                <p className="text-xs font-medium">{item.title}</p>
                <p className="text-[10px] text-white/30">{item.ep}</p>
              </div>
            </div>
            <span className="text-[10px] font-medium text-accent-cyan">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
