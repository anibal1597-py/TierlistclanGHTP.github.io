import type { TierLevel, GameMode } from "@/lib/types"
import { cn } from "@/lib/utils"
import {
  Heart,
  Swords,
  Shield,
  Gem,
  Flame,
  TreePine,
  Hammer,
  Sparkles,
} from "lucide-react"

const modeIconMap: Record<GameMode, React.ElementType> = {
  overall: Swords,
  uhc: Heart,
  axe: Hammer,
  sword: Swords,
  diamond_pot: Gem,
  netherite_pot: Flame,
  smp: TreePine,
  mace: Shield,
  vanilla: Sparkles,
}

const modeIconColor: Record<GameMode, string> = {
  overall: "text-foreground",
  uhc: "text-red-400",
  axe: "text-muted-foreground",
  sword: "text-blue-400",
  diamond_pot: "text-cyan-400",
  netherite_pot: "text-rose-400",
  smp: "text-teal-400",
  mace: "text-muted-foreground",
  vanilla: "text-indigo-400",
}

const tierRingColors: Record<string, { ring: string; bg: string; text: string }> = {
  HT1: { ring: "ring-yellow-500", bg: "bg-yellow-500/15", text: "text-yellow-400" },
  HT2: { ring: "ring-orange-500", bg: "bg-orange-500/15", text: "text-orange-400" },
  HT3: { ring: "ring-emerald-500", bg: "bg-emerald-500/15", text: "text-emerald-400" },
  HT4: { ring: "ring-blue-500", bg: "bg-blue-500/15", text: "text-blue-400" },
  HT5: { ring: "ring-indigo-500", bg: "bg-indigo-500/15", text: "text-indigo-400" },
  LT1: { ring: "ring-amber-400", bg: "bg-amber-400/15", text: "text-amber-300" },
  LT2: { ring: "ring-lime-500", bg: "bg-lime-500/15", text: "text-lime-400" },
  LT3: { ring: "ring-teal-500", bg: "bg-teal-500/15", text: "text-teal-400" },
  LT4: { ring: "ring-purple-400", bg: "bg-purple-400/15", text: "text-purple-300" },
  LT5: { ring: "ring-rose-500", bg: "bg-rose-500/15", text: "text-rose-400" },
}

export function TierBadge({
  tier,
  mode,
}: {
  tier: TierLevel
  mode?: GameMode
}) {
  if (tier === "-") {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="flex size-9 items-center justify-center rounded-full bg-[#1e1e2a] ring-2 ring-[#333]">
          <span className="text-xs text-muted-foreground">-</span>
        </div>
        <span className="text-[10px] text-muted-foreground">-</span>
      </div>
    )
  }

  const colors = tierRingColors[tier] ?? tierRingColors.LT3
  const IconComponent = mode ? modeIconMap[mode] : null
  const iconColor = mode ? modeIconColor[mode] : "text-foreground"

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={cn(
          "flex size-9 items-center justify-center rounded-full ring-[2.5px]",
          colors.bg,
          colors.ring
        )}
      >
        {IconComponent ? (
          <IconComponent className={cn("size-4", iconColor)} />
        ) : (
          <span className={cn("text-xs font-bold", colors.text)}>
            {tier.charAt(0)}
          </span>
        )}
      </div>
      <span className={cn("text-[10px] font-semibold", colors.text)}>
        {tier}
      </span>
    </div>
  )
}
