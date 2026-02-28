"use client"

import Image from "next/image"
import { useState } from "react"

export function PlayerAvatar({
  name,
  size = 40,
}: {
  name: string
  size?: number
}) {
  const [error, setError] = useState(false)
  const src = `https://mc-heads.net/avatar/${name}/${size}`

  if (error) {
    return (
      <div
        className="flex items-center justify-center rounded bg-secondary text-xs font-bold text-muted-foreground"
        style={{ width: size, height: size }}
      >
        {name.charAt(0).toUpperCase()}
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={`Avatar de ${name}`}
      width={size}
      height={size}
      className="rounded"
      onError={() => setError(true)}
      unoptimized
    />
  )
}
