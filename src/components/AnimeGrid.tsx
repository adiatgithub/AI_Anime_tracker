import { Play, Star, Sparkles, MoreHorizontal } from "lucide-react";
import { animeList } from "../data/mockData";
import type { Anime, AnimeStatus } from "../data/mockData";

const statusConfig: Record<AnimeStatus, { label: string; color: string; bg: string }> = {
  watching: { label: "Watching", color: "text-accent-pink", bg: "bg-accent-pink/15" },
  completed: { label: "Completed", color: "text-emerald-400", bg: "bg-emerald-400/15" },
  "plan-to-watch": { label: "Plan to Watch", color: "text-accent-purple", bg: "bg-accent-purple/15" },
  "on-hold": { label: "On Hold", color: "text-amber-400", bg: "bg-amber-400/15" },
  dropped: { label: "Dropped", color: "text-red-400", bg: "bg-red-400/15" },
};

function AnimeCard({ anime }: { anime: Anime }) {
  const status = statusConfig[anime.status];
  const progress = anime.episodes > 0 ? (anime.watched / anime.episodes) * 100 : 0;

  return (
    <div className="group glass-card overflow-hidden">
      {/* Cover */}
      <div className="anime-cover relative aspect-[3/4]">
        <img
          src={anime.cover}
          alt={anime.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* AI Score badge */}
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg border border-white/10 bg-black/60 px-2 py-1 backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-accent-pink" />
          <span className="text-[11px] font-bold">{anime.aiScore}</span>
        </div>
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-pink/90 text-white shadow-lg shadow-accent-pink/30 backdrop-blur-sm transition-transform hover:scale-110">
            <Play className="h-5 w-5 fill-white" />
          </button>
        </div>
        {/* Status badge */}
        <div className="absolute bottom-3 left-3">
          <span
            className={`rounded-lg px-2 py-1 text-[10px] font-semibold backdrop-blur-md ${status.bg} ${status.color}`}
          >
            {status.label}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="mb-1 flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <h4 className="truncate text-sm font-semibold">{anime.title}</h4>
            <p className="truncate text-[11px] text-white/30">{anime.titleJapanese}</p>
          </div>
          <button className="ml-2 rounded-lg p-1 text-white/20 transition-colors hover:bg-white/5 hover:text-white/50">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>

        {/* Genres */}
        <div className="mb-3 flex flex-wrap gap-1">
          {anime.genres.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-white/40"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Progress */}
        {anime.status === "watching" && (
          <div className="mb-2">
            <div className="mb-1 flex justify-between text-[10px]">
              <span className="text-white/40">
                Ep {anime.watched}/{anime.episodes}
              </span>
              <span className="font-mono text-white/30">{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-pink to-accent-purple transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Rating & AI reason */}
        <div className="flex items-center justify-between">
          {anime.rating > 0 ? (
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold">{anime.rating}</span>
            </div>
          ) : (
            <span className="text-[10px] text-white/25">Not rated</span>
          )}
          {anime.aiReason && (
            <span className="max-w-[140px] truncate text-[10px] italic text-accent-purple/60">
              AI: {anime.aiReason}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function AnimeGrid() {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Continue Watching</h3>
          <p className="text-sm text-white/40">Pick up where you left off</p>
        </div>
        <div className="flex gap-2">
          {["All", "Watching", "Plan to Watch", "Completed"].map((filter, i) => (
            <button
              key={filter}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                i === 0
                  ? "bg-accent-purple/20 text-accent-purple"
                  : "text-white/40 hover:bg-white/5 hover:text-white/60"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 xl:grid-cols-4">
        {animeList.map((anime) => (
          <AnimeCard key={anime.id} anime={anime} />
        ))}
      </div>
    </div>
  );
}
