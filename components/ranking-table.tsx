"use client"

import type { Player, GameMode, Region } from "@/lib/types"
import { GAME_MODES } from "@/lib/types"
import { PlayerAvatar } from "./player-avatar"
import { RegionBadge } from "./region-badge"
import { TierBadge } from "./tier-badge"
import { cn } from "@/lib/utils"
import { Star, Sword } from "lucide-react"

function getRankIcon(rank: string) {
  switch (rank) {
    case "Leyenda":
      return <Star className="size-3 fill-primary text-primary" />
    case "Maestro":
      return <Sword className="size-3 text-muted-foreground" />
    default:
      return null
  }
}

function getPositionStyle(pos: number) {
  if (pos === 1) return "bg-yellow-500/10 border-l-4 border-l-yellow-500"
  if (pos === 2) return "bg-gray-400/5 border-l-4 border-l-gray-400"
  if (pos === 3) return "bg-amber-700/10 border-l-4 border-l-amber-700"
  return "border-l-4 border-l-transparent"
}

export function RankingTable({
  players,
  activeMode,
  regionFilter,
  onPlayerClick,
}: {
  players: Player[]
  activeMode: GameMode
  regionFilter: Region | "all"
  onPlayerClick?: (player: Player, position: number) => void
}) {
  const filtered = players
    .filter((p) => regionFilter === "all" || p.region === regionFilter)
    .sort((a, b) => b.points - a.points)

  const modesToShow =
    activeMode === "overall"
      ? GAME_MODES.filter((m) => m.key !== "overall")
      : GAME_MODES.filter((m) => m.key === activeMode)

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      {/* Header */}
      <div className="grid min-w-[800px] grid-cols-[60px_80px_1fr_100px_80px_1fr] items-center gap-2 border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <span>Pos</span>
        <span className="sr-only">Avatar</span>
        <span>Jugador</span>
        <span className="text-center">Region</span>
        <span className="text-center">Puntos</span>
        <span className="text-center">Tiers por Modo</span>
      </div>

      {/* Rows */}
      {filtered.map((player, index) => {
        const pos = index + 1
        return (
          <div
            key={player.id}
            role="button"
            tabIndex={0}
            onClick={() => onPlayerClick?.(player, pos)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onPlayerClick?.(player, pos)
              }
            }}
            className={cn(
              "grid min-w-[800px] cursor-pointer grid-cols-[60px_80px_1fr_100px_80px_1fr] items-center gap-2 px-4 py-3 transition-colors hover:bg-secondary/50",
              getPositionStyle(pos),
              index < filtered.length - 1 && "border-b border-border/50"
            )}
          >
            {/* Position */}
            <span
              className={cn(
                "text-lg font-bold",
                pos === 1 && "text-yellow-500",
                pos === 2 && "text-gray-400",
                pos === 3 && "text-amber-700",
                pos > 3 && "text-muted-foreground"
              )}
            >
              {pos}.
            </span>

            {/* Avatar */}
            <div>
              <PlayerAvatar name={player.name} size={40} />
            </div>

            {/* Player info */}
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">
                  {player.name}
                </span>
                {player.streak > 0 && (
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
                    +{player.streak}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                {getRankIcon(player.rank)}
                <span>{player.rank}</span>
              </div>
            </div>

            {/* Region */}
            <div className="flex justify-center">
              <RegionBadge region={player.region} />
            </div>

            {/* Points */}
            <div className="text-center text-lg font-bold text-foreground">
              {player.points}
            </div>

            {/* Tiers */}
            <div className="flex items-center justify-center gap-1.5">
              {modesToShow.map((mode) => {
                const tierEntry = player.tiers.find(
                  (t) => t.mode === mode.key
                )
                return (
                  <TierBadge
                    key={mode.key}
                    tier={tierEntry?.tier ?? "-"}
                    mode={mode.key}
                  />
                )
              })}
            </div>
          </div>
        )
      })}

      {filtered.length === 0 && (
        <div className="flex items-center justify-center py-12 text-muted-foreground">
          No se encontraron jugadores
        </div>
      )}
    </div>
  )
}
