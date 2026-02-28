"use client"

import type { Player, GameMode, Region, TierLevel } from "@/lib/types"
import { PlayerAvatar } from "./player-avatar"
import { cn } from "@/lib/utils"
import { Trophy, ChevronUp } from "lucide-react"

const TIER_GROUPS: {
  label: string
  tiers: TierLevel[]
  borderColor: string
  headerBg: string
  trophyColor: string
  highlightRow: string
}[] = [
  {
    label: "Tier 1",
    tiers: ["HT1", "LT1"],
    borderColor: "border-t-emerald-500",
    headerBg: "bg-emerald-500/10",
    trophyColor: "text-emerald-400",
    highlightRow: "bg-emerald-500/5",
  },
  {
    label: "Tier 2",
    tiers: ["HT2", "LT2"],
    borderColor: "border-t-gray-400",
    headerBg: "bg-gray-400/10",
    trophyColor: "text-gray-400",
    highlightRow: "",
  },
  {
    label: "Tier 3",
    tiers: ["HT3", "LT3"],
    borderColor: "border-t-amber-600",
    headerBg: "bg-amber-600/10",
    trophyColor: "text-amber-500",
    highlightRow: "",
  },
  {
    label: "Tier 4",
    tiers: ["HT4", "LT4"],
    borderColor: "",
    headerBg: "bg-secondary/50",
    trophyColor: "text-muted-foreground",
    highlightRow: "",
  },
  {
    label: "Tier 5",
    tiers: ["HT5", "LT5"],
    borderColor: "",
    headerBg: "bg-secondary/50",
    trophyColor: "text-muted-foreground",
    highlightRow: "",
  },
]

export function TierListView({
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
  const filtered = players.filter(
    (p) => regionFilter === "all" || p.region === regionFilter
  )

  function getPlayersForTierGroup(tiers: TierLevel[]) {
    return filtered
      .filter((p) => {
        const tierEntry = p.tiers.find((t) => t.mode === activeMode)
        return tierEntry && tiers.includes(tierEntry.tier)
      })
      .sort((a, b) => {
        const tierA = a.tiers.find((t) => t.mode === activeMode)
        const tierB = b.tiers.find((t) => t.mode === activeMode)
        const tierOrder = [
          "HT1", "LT1", "HT2", "LT2", "HT3", "LT3",
          "HT4", "LT4", "HT5", "LT5", "-",
        ]
        const idxA = tierOrder.indexOf(tierA?.tier ?? "-")
        const idxB = tierOrder.indexOf(tierB?.tier ?? "-")
        if (idxA !== idxB) return idxA - idxB
        return b.points - a.points
      })
  }

  function getOverallPosition(player: Player) {
    const sorted = [...players].sort((a, b) => b.points - a.points)
    return sorted.findIndex((p) => p.id === player.id) + 1
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {TIER_GROUPS.map((group) => {
        const groupPlayers = getPlayersForTierGroup(group.tiers)
        return (
          <div
            key={group.label}
            className={cn(
              "flex flex-col overflow-hidden rounded-lg border border-border bg-card",
              group.borderColor && `border-t-2 ${group.borderColor}`
            )}
          >
            {/* Tier Header */}
            <div
              className={cn(
                "flex items-center justify-center gap-2 px-3 py-3 text-sm font-bold",
                group.headerBg
              )}
            >
              {group.tiers.some((t) =>
                ["HT1", "LT1", "HT2", "LT2", "HT3", "LT3"].includes(t)
              ) && <Trophy className={cn("size-4", group.trophyColor)} />}
              <span className="text-foreground">{group.label}</span>
            </div>

            {/* Player list */}
            <div className="flex flex-col">
              {groupPlayers.length === 0 ? (
                <div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
                  Sin jugadores
                </div>
              ) : (
                groupPlayers.map((player, idx) => (
                  <div
                    key={player.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      onPlayerClick?.(player, getOverallPosition(player))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        onPlayerClick?.(player, getOverallPosition(player))
                      }
                    }}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 px-3 py-2 transition-colors hover:bg-secondary/50",
                      idx === 0 && group.highlightRow,
                      idx < groupPlayers.length - 1 &&
                        "border-b border-border/30"
                    )}
                  >
                    <PlayerAvatar name={player.name} size={28} />
                    <span className="flex-1 truncate text-sm font-medium text-foreground">
                      {player.name}
                    </span>
                    <ChevronUp className="size-3 text-muted-foreground/50" />
                  </div>
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
