export type Region = "SA" | "NA" | "EU" | "AS"

export type GameMode =
  | "overall"
  | "uhc"
  | "axe"
  | "sword"
  | "diamond_pot"
  | "netherite_pot"
  | "smp"
  | "mace"
  | "vanilla"

export type TierLevel =
  | "HT1" | "HT2" | "HT3" | "HT4" | "HT5"
  | "LT1" | "LT2" | "LT3" | "LT4" | "LT5"
  | "-"

export type PlayerRank = "Leyenda" | "Maestro" | "Diamante" | "Oro" | "Plata" | "Bronce"

export interface TierByMode {
  mode: GameMode
  tier: TierLevel
}

export interface Player {
  id: string
  name: string
  rank: PlayerRank
  region: Region
  country: string
  points: number
  streak: number
  tiers: TierByMode[]
  avatarUrl?: string
}

export const GAME_MODES: { key: GameMode; label: string; icon: string }[] = [
  { key: "overall", label: "Overall", icon: "trophy" },
  { key: "uhc", label: "UHC", icon: "heart" },
  { key: "axe", label: "Axe", icon: "axe" },
  { key: "sword", label: "Sword", icon: "sword" },
  { key: "diamond_pot", label: "Diamond Pot", icon: "diamond" },
  { key: "netherite_pot", label: "Netherite Pot", icon: "netherite" },
  { key: "smp", label: "SMP", icon: "smp" },
  { key: "mace", label: "Mace", icon: "mace" },
  { key: "vanilla", label: "Vanilla", icon: "vanilla" },
]

export const REGIONS: Region[] = ["SA", "NA", "EU", "AS"]

export const RANKS: PlayerRank[] = ["Leyenda", "Maestro", "Diamante", "Oro", "Plata", "Bronce"]

export const TIER_LEVELS: TierLevel[] = [
  "HT1", "HT2", "HT3", "HT4", "HT5",
  "LT1", "LT2", "LT3", "LT4", "LT5",
  "-",
]
