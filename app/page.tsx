"use client"

import { useState } from "react"
import type { Player, GameMode, Region } from "@/lib/types"
import { REGIONS } from "@/lib/types"
import { Navbar } from "@/components/navbar"
import { GameModeTabs } from "@/components/game-mode-tabs"
import { RankingTable } from "@/components/ranking-table"
import { TierListView } from "@/components/tier-list-view"
import { PlayerProfileDialog } from "@/components/player-profile-dialog"
import { usePlayers } from "@/hooks/use-players"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RefreshCw } from "lucide-react"

export default function Home() {
  const { players, loading, fetchPlayers } = usePlayers()
  const [activeMode, setActiveMode] = useState<GameMode>("overall")
  const [regionFilter, setRegionFilter] = useState<Region | "all">("all")
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)
  const [selectedPosition, setSelectedPosition] = useState(0)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 lg:px-8">
        {/* Game Mode Selector */}
        <GameModeTabs active={activeMode} onChange={setActiveMode} />

        {/* Rankings Section */}
        <section className="flex flex-col gap-4">
          {/* Section header with filters */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-foreground text-balance">
              Rankings{" "}
              <span className="capitalize">
                {activeMode === "overall"
                  ? "Overall"
                  : activeMode.replace("_", " ")}
              </span>
            </h2>

            <div className="flex items-center gap-3">
              <Select
                value={regionFilter}
                onValueChange={(v) => setRegionFilter(v as Region | "all")}
              >
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {REGIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <button
                onClick={fetchPlayers}
                disabled={loading}
                className="flex items-center justify-center rounded-md border border-border bg-card p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-50"
                aria-label="Refrescar datos"
              >
                <RefreshCw
                  className={`size-4 ${loading ? "animate-spin" : ""}`}
                />
              </button>
            </div>
          </div>

          {/* Table / Tier List */}
          {loading && players.length === 0 ? (
            <div className="flex items-center justify-center rounded-lg border border-border bg-card py-20">
              <RefreshCw className="size-6 animate-spin text-primary" />
            </div>
          ) : activeMode === "overall" ? (
            <RankingTable
              players={players}
              activeMode={activeMode}
              regionFilter={regionFilter}
              onPlayerClick={(player, position) => {
                setSelectedPlayer(player)
                setSelectedPosition(position)
                setProfileOpen(true)
              }}
            />
          ) : (
            <TierListView
              players={players}
              activeMode={activeMode}
              regionFilter={regionFilter}
              onPlayerClick={(player, position) => {
                setSelectedPlayer(player)
                setSelectedPosition(position)
                setProfileOpen(true)
              }}
            />
          )}
        </section>
      </main>

      {/* Player Profile Dialog */}
      <PlayerProfileDialog
        open={profileOpen}
        onOpenChange={setProfileOpen}
        player={selectedPlayer}
        position={selectedPosition}
      />

      {/* Footer */}
      <footer className="border-t border-border bg-[#0d0d14] py-6 text-center text-xs text-muted-foreground">
        TierListMc PvP Rankings
      </footer>
    </div>
  )
}
