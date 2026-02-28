"use client"

import { useState, useEffect } from "react"
import type { Player, Region, PlayerRank, TierLevel, TierByMode } from "@/lib/types"
import { REGIONS, RANKS, TIER_LEVELS, GAME_MODES } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { GameModeIcon } from "./game-mode-icons"

const modesToEdit = GAME_MODES.filter((m) => m.key !== "overall")

const emptyTiers: TierByMode[] = modesToEdit.map((m) => ({
  mode: m.key,
  tier: "LT3" as TierLevel,
}))

const defaultPlayer: Omit<Player, "id"> = {
  name: "",
  rank: "Bronce",
  region: "SA",
  country: "",
  points: 0,
  streak: 0,
  tiers: emptyTiers,
}

export function PlayerFormDialog({
  open,
  onOpenChange,
  player,
  onSave,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  player?: Player | null
  onSave: (player: Omit<Player, "id"> & { id?: string }) => void
}) {
  const [form, setForm] = useState<Omit<Player, "id"> & { id?: string }>(
    defaultPlayer
  )
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (player) {
      setForm(player)
    } else {
      setForm({ ...defaultPlayer, tiers: emptyTiers.map((t) => ({ ...t })) })
    }
  }, [player, open])

  function setTier(modeKey: string, tier: TierLevel) {
    setForm((prev) => ({
      ...prev,
      tiers: prev.tiers.map((t) =>
        t.mode === modeKey ? { ...t, tier } : t
      ),
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) return
    setSaving(true)
    try {
      await onSave(form)
      onOpenChange(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {player ? "Editar Jugador" : "Nuevo Jugador"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Basic info */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Nombre
              </label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Nombre del jugador"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Rango
              </label>
              <Select
                value={form.rank}
                onValueChange={(v) =>
                  setForm((prev) => ({ ...prev, rank: v as PlayerRank }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RANKS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Region
              </label>
              <Select
                value={form.region}
                onValueChange={(v) =>
                  setForm((prev) => ({ ...prev, region: v as Region }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {REGIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Pais
              </label>
              <Input
                value={form.country}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, country: e.target.value }))
                }
                placeholder="Ej: Argentina, Mexico..."
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Puntos
              </label>
              <Input
                type="number"
                value={form.points}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    points: parseInt(e.target.value) || 0,
                  }))
                }
                min={0}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Racha
              </label>
              <Input
                type="number"
                value={form.streak}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    streak: parseInt(e.target.value) || 0,
                  }))
                }
                min={0}
              />
            </div>
          </div>

          {/* Tiers */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">
              Tiers por Modo
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {modesToEdit.map((mode) => {
                const current =
                  form.tiers.find((t) => t.mode === mode.key)?.tier ?? "-"
                return (
                  <div
                    key={mode.key}
                    className="flex items-center gap-3 rounded-md border border-border bg-secondary/50 px-3 py-2"
                  >
                    <GameModeIcon mode={mode.key} className="size-4" />
                    <span className="min-w-[90px] text-sm text-foreground">
                      {mode.label}
                    </span>
                    <Select
                      value={current}
                      onValueChange={(v) =>
                        setTier(mode.key, v as TierLevel)
                      }
                    >
                      <SelectTrigger className="w-[90px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TIER_LEVELS.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )
              })}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={saving || !form.name.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {saving ? "Guardando..." : player ? "Guardar Cambios" : "Crear Jugador"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
