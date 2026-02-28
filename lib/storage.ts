import { readFile, writeFile, access } from "fs/promises"
import { join } from "path"
import type { Player } from "./types"
import { defaultPlayers } from "./players-data"

const DATA_FILE = join(process.cwd(), "data", "players.json")

async function ensureDataDir() {
  const { mkdir } = await import("fs/promises")
  const dir = join(process.cwd(), "data")
  try {
    await access(dir)
  } catch {
    await mkdir(dir, { recursive: true })
  }
}

export async function readPlayers(): Promise<Player[]> {
  try {
    await ensureDataDir()
    await access(DATA_FILE)
    const raw = await readFile(DATA_FILE, "utf-8")
    return JSON.parse(raw) as Player[]
  } catch {
    // File doesn't exist yet — seed with defaults
    await writePlayers(defaultPlayers)
    return [...defaultPlayers]
  }
}

export async function writePlayers(players: Player[]): Promise<void> {
  await ensureDataDir()
  await writeFile(DATA_FILE, JSON.stringify(players, null, 2), "utf-8")
}
