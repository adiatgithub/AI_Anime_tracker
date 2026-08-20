export type AnimeStatus = "watching" | "completed" | "plan-to-watch" | "on-hold" | "dropped";

export interface Anime {
  id: string;
  title: string;
  titleJapanese: string;
  cover: string;
  status: AnimeStatus;
  episodes: number;
  watched: number;
  rating: number;
  genres: string[];
  season: string;
  aiScore: number;
  aiReason?: string;
}

export interface AIInsight {
  id: string;
  type: "recommendation" | "trend" | "milestone" | "schedule";
  title: string;
  description: string;
  confidence: number;
}

export interface StatCard {
  label: string;
  value: string | number;
  change: string;
  trend: "up" | "down" | "neutral";
}

export const stats: StatCard[] = [
  { label: "Currently Watching", value: 12, change: "+2 this week", trend: "up" },
  { label: "Completed", value: 87, change: "+5 this month", trend: "up" },
  { label: "Plan to Watch", value: 34, change: "AI curated", trend: "neutral" },
  { label: "Hours Watched", value: "1,247", change: "+18h this week", trend: "up" },
];

export const animeList: Anime[] = [
  {
    id: "1",
    title: "Frieren: Beyond Journey's End",
    titleJapanese: "葬送のフリーレン",
    cover: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=560&fit=crop",
    status: "watching",
    episodes: 28,
    watched: 22,
    rating: 9.2,
    genres: ["Fantasy", "Adventure", "Drama"],
    season: "Fall 2023",
    aiScore: 98,
    aiReason: "Matches your love for slow-burn fantasy with emotional depth",
  },
  {
    id: "2",
    title: "Solo Leveling",
    titleJapanese: "俺だけレベルアップな件",
    cover: "https://images.unsplash.com/photo-1612036785642-2f9a8b4c8b8e?w=400&h=560&fit=crop",
    status: "watching",
    episodes: 12,
    watched: 8,
    rating: 8.7,
    genres: ["Action", "Fantasy"],
    season: "Winter 2024",
    aiScore: 94,
    aiReason: "High action pacing fits your weekend binge pattern",
  },
  {
    id: "3",
    title: "Vinland Saga S2",
    titleJapanese: "ヴィンランド・サガ",
    cover: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=560&fit=crop",
    status: "completed",
    episodes: 24,
    watched: 24,
    rating: 9.5,
    genres: ["Historical", "Drama", "Action"],
    season: "Winter 2023",
    aiScore: 96,
  },
  {
    id: "4",
    title: "Dandadan",
    titleJapanese: "ダンダダン",
    cover: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400&h=560&fit=crop",
    status: "watching",
    episodes: 12,
    watched: 5,
    rating: 8.9,
    genres: ["Comedy", "Supernatural", "Action"],
    season: "Fall 2024",
    aiScore: 91,
    aiReason: "Chaos energy — perfect palate cleanser after heavy dramas",
  },
  {
    id: "5",
    title: "Chainsaw Man",
    titleJapanese: "チェンソーマン",
    cover: "https://images.unsplash.com/photo-1560975898-3a412638f37?w=400&h=560&fit=crop",
    status: "plan-to-watch",
    episodes: 12,
    watched: 0,
    rating: 0,
    genres: ["Action", "Horror", "Supernatural"],
    season: "Fall 2022",
    aiScore: 89,
    aiReason: "Top pick based on your action + dark humor preferences",
  },
  {
    id: "6",
    title: "Spy x Family S2",
    titleJapanese: "スパイファミリー",
    cover: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&h=560&fit=crop",
    status: "plan-to-watch",
    episodes: 12,
    watched: 0,
    rating: 0,
    genres: ["Comedy", "Action", "Slice of Life"],
    season: "Fall 2023",
    aiScore: 87,
  },
];

export const aiInsights: AIInsight[] = [
  {
    id: "1",
    type: "recommendation",
    title: "Perfect weekend pick",
    description:
      "Based on your mood patterns, 'Blue Lock S2' has a 92% match score. You tend to prefer competitive sports anime on Saturdays.",
    confidence: 92,
  },
  {
    id: "2",
    type: "schedule",
    title: "Catch up reminder",
    description:
      "You're 6 episodes behind on Frieren. At your usual pace (2 eps/day), you'll finish by Friday.",
    confidence: 88,
  },
  {
    id: "3",
    type: "trend",
    title: "Genre shift detected",
    description:
      "You've watched 40% more fantasy anime this month. AI has updated your recommendations accordingly.",
    confidence: 85,
  },
  {
    id: "4",
    type: "milestone",
    title: "Almost at 100 completed!",
    description:
      "Complete 3 more series to hit your century milestone. Chainsaw Man would get you 1/3 of the way.",
    confidence: 100,
  },
];

export const weeklyActivity = [
  { day: "Mon", episodes: 3 },
  { day: "Tue", episodes: 1 },
  { day: "Wed", episodes: 4 },
  { day: "Thu", episodes: 2 },
  { day: "Fri", episodes: 5 },
  { day: "Sat", episodes: 8 },
  { day: "Sun", episodes: 6 },
];

export const genreDistribution = [
  { genre: "Fantasy", percent: 32, color: "#a855f7" },
  { genre: "Action", percent: 24, color: "#ff6b9d" },
  { genre: "Drama", percent: 18, color: "#22d3ee" },
  { genre: "Comedy", percent: 14, color: "#fbbf24" },
  { genre: "Other", percent: 12, color: "#6b7280" },
];
