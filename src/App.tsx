import { Sidebar, Header } from "./components/Sidebar";
import { StatsCards } from "./components/StatsCards";
import { AnimeGrid } from "./components/AnimeGrid";
import { AIInsightsPanel } from "./components/AIInsightsPanel";
import { ActivityChart, GenreChart, CurrentlyAiring } from "./components/Charts";

export default function App() {
  return (
    <div className="min-h-screen bg-surface bg-mesh-gradient">
      <Sidebar />

      <main className="ml-64">
        <Header />

        <div className="p-8">
          {/* Stats row */}
          <StatsCards />

          {/* Main content grid */}
          <div className="mt-6 grid grid-cols-12 gap-6">
            {/* Left column — anime grid */}
            <div className="col-span-8">
              <AnimeGrid />
            </div>

            {/* Right column — AI + charts */}
            <div className="col-span-4 flex flex-col gap-4">
              <div className="min-h-[420px]">
                <AIInsightsPanel />
              </div>
              <ActivityChart />
              <GenreChart />
              <CurrentlyAiring />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
