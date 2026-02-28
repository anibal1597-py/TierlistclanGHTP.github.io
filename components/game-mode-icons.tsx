import type { GameMode } from "@/lib/types"
import {
  Trophy,
  Heart,
  Swords,
  Shield,
  Gem,
  Flame,
  TreePine,
  Hammer,
  Sparkles,
} from "lucide-react"

const iconMap: Record<GameMode, React.ElementType> = {
  overall: Trophy,
  uhc: Heart,
  axe: Hammer,
  sword: Swords,
  diamond_pot: Gem,
  netherite_pot: Flame,
  smp: TreePine,
  mace: Shield,
  vanilla: Sparkles,
}

const colorMap: Record<GameMode, string> = {
  overall: "text-primary",
  uhc: "text-red-400",
  axe: "text-muted-foreground",
  sword: "text-blue-400",
  diamond_pot: "text-cyan-400",
  netherite_pot: "text-rose-400",
  smp: "text-teal-400",
  mace: "text-muted-foreground",
  vanilla: "text-indigo-400",
}

export function GameModeIcon({
  mode,
  className,
}: {
  mode: GameMode
  className?: string
}) {
  const Icon = iconMap[mode]
  return <Icon className={`${colorMap[mode]} ${className ?? "size-5"}`} />
}
