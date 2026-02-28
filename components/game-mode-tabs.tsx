"use client"

import type { GameMode } from "@/lib/types"
import { GAME_MODES } from "@/lib/types"
import { GameModeIcon } from "./game-mode-icons"
import { cn } from "@/lib/utils"

export function GameModeTabs({
  active,
  onChange,
}: {
  active: GameMode
  onChange: (mode: GameMode) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-2">
      {GAME_MODES.map((mode) => (
        <button
          key={mode.key}
          onClick={() => onChange(mode.key)}
          className={cn(
            "flex flex-col items-center gap-1 rounded-md px-4 py-2 text-xs font-medium transition-all",
            active === mode.key
              ? "bg-secondary text-foreground shadow-sm"
              : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
          )}
        >
          <GameModeIcon mode={mode.key} className="size-5" />
          <span className="hidden sm:inline">{mode.label}</span>
        </button>
      ))}
    </div>
  )
}
