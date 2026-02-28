"use client"

import { useState, useEffect, useCallback } from "react"
import type { Player } from "@/lib/types"

const LOCAL_STORAGE_KEY = "elitestorm_players_v2"

function saveToLocal(players: Player[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(players))
  } catch {
    // localStorage not available or full
  }
}

function loadFromLocal(): Player[] | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Player[]
  } catch {
    // localStorage not available
  }
  return null
}

export function usePlayers() {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)

  const fetchPlayers = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/players")
      if (!res.ok) throw new Error("Failed to fetch")
      const data: Player[] = await res.json()
      setPlayers(data)
      saveToLocal(data)
    } catch {
      // If server fails, try loading from localStorage
      const local = loadFromLocal()
      if (local && local.length > 0) {
        setPlayers(local)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPlayers()
  }, [fetchPlayers])

  const createPlayer = useCallback(
    async (playerData: Omit<Player, "id">) => {
      const res = await fetch("/api/players", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(playerData),
      })
      if (!res.ok) throw new Error("Failed to create")
      await fetchPlayers()
    },
    [fetchPlayers]
  )

  const updatePlayer = useCallback(
    async (playerData: Player) => {
      const res = await fetch("/api/players", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(playerData),
      })
      if (!res.ok) throw new Error("Failed to update")
      await fetchPlayers()
    },
    [fetchPlayers]
  )

  const deletePlayer = useCallback(
    async (id: string) => {
      const res = await fetch(`/api/players?id=${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete")
      await fetchPlayers()
    },
    [fetchPlayers]
  )

  return {
    players,
    loading,
    fetchPlayers,
    createPlayer,
    updatePlayer,
    deletePlayer,
  }
}
