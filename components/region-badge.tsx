import type { Region } from "@/lib/types"
import { cn } from "@/lib/utils"

const regionStyles: Record<Region, string> = {
  SA: "bg-emerald-600 text-white",
  NA: "bg-red-600 text-white",
  EU: "bg-blue-600 text-white",
  AS: "bg-amber-600 text-white",
}

export function RegionBadge({ region }: { region: Region }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-bold",
        regionStyles[region]
      )}
    >
      {region}
    </span>
  )
}
