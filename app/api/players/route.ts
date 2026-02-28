import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { readPlayers, writePlayers } from "@/lib/storage"
import type { Player } from "@/lib/types"

export const dynamic = "force-dynamic"

async function isAuthenticated() {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")
  return !!session?.value
}

export async function GET() {
  const players = await readPlayers()
  return NextResponse.json(players)
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const body = await request.json()
  const players = await readPlayers()

  const newPlayer: Player = {
    ...body,
    id: Date.now().toString(),
  }
  players.push(newPlayer)
  players.sort((a, b) => b.points - a.points)

  await writePlayers(players)
  return NextResponse.json(newPlayer, { status: 201 })
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const body = await request.json()
  const players = await readPlayers()

  const index = players.findIndex((p) => p.id === body.id)
  if (index === -1) {
    return NextResponse.json({ error: "Player not found" }, { status: 404 })
  }
  players[index] = body
  players.sort((a, b) => b.points - a.points)

  await writePlayers(players)
  return NextResponse.json(players[index])
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 })
  }

  const players = await readPlayers()
  const index = players.findIndex((p) => p.id === id)
  if (index === -1) {
    return NextResponse.json({ error: "Player not found" }, { status: 404 })
  }
  players.splice(index, 1)

  await writePlayers(players)
  return NextResponse.json({ success: true })
}
