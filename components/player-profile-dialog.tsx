"use client"

import type { Player } from "@/lib/types"
import { GAME_MODES } from "@/lib/types"
import { PlayerAvatar } from "./player-avatar"
import { RegionBadge } from "./region-badge"
import { TierBadge } from "./tier-badge"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"
import { Star, Sword, Gem, Crown, Medal, Shield } from "lucide-react"

function getRankDisplay(rank: string) {
  const config: Record<string, { icon: React.ElementType; color: string }> = {
    Leyenda: { icon: Crown, color: "text-primary" },
    Maestro: { icon: Sword, color: "text-muted-foreground" },
    Diamante: { icon: Gem, color: "text-cyan-400" },
    Oro: { icon: Medal, color: "text-yellow-400" },
    Plata: { icon: Shield, color: "text-gray-400" },
    Bronce: { icon: Star, color: "text-amber-700" },
  }
  const entry = config[rank] ?? config.Bronce
  const Icon = entry.icon
  return (
    <div className="flex items-center gap-1.5">
      <Icon className={`size-4 ${entry.color}`} />
      <span className={`text-sm font-medium ${entry.color}`}>{rank}</span>
    </div>
  )
}

const modesToShow = GAME_MODES.filter((m) => m.key !== "overall")

export function PlayerProfileDialog({
  open,
  onOpenChange,
  player,
  position,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  player: Player | null
  position: number
}) {
  if (!player) return null

  const modesPlayed = player.tiers.filter((t) => t.tier !== "-").length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-border bg-card p-0 overflow-hidden">
        {/* Top section */}
        <div className="flex gap-4 p-6 pb-4">
          {/* Avatar - larger bust image */}
          <div className="">
            <div className="overflow-hidden rounded-lg border-2 border-border">
              <PlayerAvatar name={player.name} size={80} />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col gap-2">
            <h2 className="text-xl font-bold uppercase tracking-wide text-foreground">
              {player.name}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <RegionBadge region={player.region} />
              <span className="rounded-md border border-border bg-secondary px-2.5 py-0.5 text-xs font-semibold text-foreground">
                {player.country}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {player.points} puntos totales
            </p>
            {getRankDisplay(player.rank)}
          </div>
        </div>

        {/* Stats boxes */}
        <div className="grid grid-cols-3 gap-3 px-6 pb-4">
          <div className="flex flex-col items-center gap-1 rounded-lg border border-border bg-secondary/50 px-3 py-3">
            <span className="text-xl font-bold text-accent">#{position}</span>
            <span className="text-[11px] text-muted-foreground text-center leading-tight">
              Posicion Overall
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-lg border border-border bg-secondary/50 px-3 py-3">
            <span className="text-xl font-bold text-accent">
              {player.points}
            </span>
            <span className="text-[11px] text-muted-foreground text-center leading-tight">
              Puntos Totales
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-lg border border-border bg-secondary/50 px-3 py-3">
            <span className="text-xl font-bold text-accent">
              {modesPlayed}
            </span>
            <span className="text-[11px] text-muted-foreground text-center leading-tight">
              Modos Jugados
            </span>
          </div>
        </div>

        {/* Tiers per mode */}
        <div className="border-t border-border px-6 py-5">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">
            Tiers por Modo
          </h3>
          <div className="flex flex-wrap items-start gap-3">
            {modesToShow.map((mode) => {
              const tierEntry = player.tiers.find((t) => t.mode === mode.key)
              const tier = tierEntry?.tier ?? "-"
              return (
                <TierBadge key={mode.key} tier={tier} mode={mode.key} />
              )
            })}
          </div>
        </div>

        {/* Streak indicator if applicable */}
        {player.streak > 0 && (
          <div className="border-t border-border px-6 py-3">
            <div className="flex items-center gap-2">
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-400">
                Racha +{player.streak}
              </span>
              <span className="text-xs text-muted-foreground">
                victorias consecutivas
              </span>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
