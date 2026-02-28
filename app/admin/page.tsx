"use client"

import { useState, useEffect } from "react"
import type { Player } from "@/lib/types"
import { Navbar } from "@/components/navbar"
import { PlayerFormDialog } from "@/components/player-form"
import { PlayerAvatar } from "@/components/player-avatar"
import { RegionBadge } from "@/components/region-badge"
import { AdminLogin } from "@/components/admin-login"
import { usePlayers } from "@/hooks/use-players"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Plus, Pencil, Trash2, Search, RefreshCw, LogOut } from "lucide-react"

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    fetch("/api/auth")
      .then((res) => res.json())
      .then((data) => setAuthenticated(data.authenticated))
      .catch(() => setAuthenticated(false))
  }, [])

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <RefreshCw className="size-6 animate-spin text-primary" />
      </div>
    )
  }

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />
  }

  return <AdminDashboard onLogout={() => setAuthenticated(false)} />
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const {
    players,
    loading,
    fetchPlayers,
    createPlayer,
    updatePlayer,
    deletePlayer: removePlayer,
  } = usePlayers()
  const [search, setSearch] = useState("")
  const [formOpen, setFormOpen] = useState(false)
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null)
  const [deleteDialog, setDeleteDialog] = useState<Player | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" })
    onLogout()
  }

  const filtered = players.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  async function handleSave(
    playerData: Omit<Player, "id"> & { id?: string }
  ) {
    if (playerData.id) {
      await updatePlayer(playerData as Player)
    } else {
      const { id: _id, ...rest } = playerData as Player
      void _id
      await createPlayer(rest)
    }
    setEditingPlayer(null)
  }

  async function handleDelete(id: string) {
    setDeleting(true)
    try {
      await removePlayer(id)
      setDeleteDialog(null)
    } finally {
      setDeleting(false)
    }
  }

  function openEdit(player: Player) {
    setEditingPlayer(player)
    setFormOpen(true)
  }

  function openNew() {
    setEditingPlayer(null)
    setFormOpen(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Panel de Administracion
            </h1>
            <p className="text-sm text-muted-foreground">
              Gestiona los jugadores del ranking
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={openNew}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="size-4" />
              Nuevo Jugador
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-border text-muted-foreground hover:text-foreground"
            >
              <LogOut className="size-4" />
              Salir
            </Button>
          </div>
        </div>

        {/* Search + Refresh */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar jugador..."
              className="pl-10"
            />
          </div>
          <button
            onClick={fetchPlayers}
            disabled={loading}
            className="flex items-center justify-center rounded-md border border-border bg-card p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-50"
            aria-label="Refrescar"
          >
            <RefreshCw
              className={`size-4 ${loading ? "animate-spin" : ""}`}
            />
          </button>
        </div>

        {/* Player list */}
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          {/* Table header */}
          <div className="hidden items-center gap-4 border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider md:grid md:grid-cols-[50px_1fr_100px_80px_100px_120px]">
            <span className="sr-only">Avatar</span>
            <span>Jugador</span>
            <span className="text-center">Region</span>
            <span className="text-center">Puntos</span>
            <span className="text-center">Rango</span>
            <span className="text-center">Acciones</span>
          </div>

          {loading && players.length === 0 ? (
            <div className="flex items-center justify-center py-16">
              <RefreshCw className="size-6 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground">
              {search
                ? "No se encontraron jugadores con ese nombre"
                : "No hay jugadores registrados"}
            </div>
          ) : (
            filtered.map((player, index) => (
              <div
                key={player.id}
                className={`flex flex-col gap-3 px-4 py-3 transition-colors hover:bg-secondary/30 md:grid md:grid-cols-[50px_1fr_100px_80px_100px_120px] md:items-center md:gap-4 ${
                  index < filtered.length - 1
                    ? "border-b border-border/50"
                    : ""
                }`}
              >
                {/* Avatar */}
                <div className="flex items-center gap-3 md:block">
                  <PlayerAvatar name={player.name} size={36} />
                  <div className="md:hidden">
                    <span className="font-semibold text-foreground">
                      {player.name}
                    </span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {player.rank}
                    </span>
                  </div>
                </div>

                {/* Name (desktop) */}
                <div className="hidden flex-col md:flex">
                  <span className="font-semibold text-foreground">
                    {player.name}
                  </span>
                  {player.streak > 0 && (
                    <span className="text-xs text-emerald-400">
                      Racha: +{player.streak}
                    </span>
                  )}
                </div>

                {/* Region */}
                <div className="flex items-center gap-2 md:justify-center">
                  <span className="text-xs text-muted-foreground md:hidden">
                    Region:
                  </span>
                  <RegionBadge region={player.region} />
                </div>

                {/* Points */}
                <div className="flex items-center gap-2 md:justify-center">
                  <span className="text-xs text-muted-foreground md:hidden">
                    Puntos:
                  </span>
                  <span className="font-bold text-foreground">
                    {player.points}
                  </span>
                </div>

                {/* Rank */}
                <div className="flex items-center gap-2 md:justify-center">
                  <span className="text-xs text-muted-foreground md:hidden">
                    Rango:
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {player.rank}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 md:justify-center">
                  <button
                    onClick={() => openEdit(player)}
                    className="flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/80"
                    aria-label={`Editar ${player.name}`}
                  >
                    <Pencil className="size-3.5" />
                    <span className="md:hidden">Editar</span>
                  </button>
                  <button
                    onClick={() => setDeleteDialog(player)}
                    className="flex items-center gap-1.5 rounded-md bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive/20"
                    aria-label={`Eliminar ${player.name}`}
                  >
                    <Trash2 className="size-3.5" />
                    <span className="md:hidden">Eliminar</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Player count */}
        <p className="text-xs text-muted-foreground">
          {filtered.length} jugador{filtered.length !== 1 ? "es" : ""}{" "}
          {search ? "encontrados" : "registrados"}
        </p>
      </main>

      {/* Player Form Dialog */}
      <PlayerFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        player={editingPlayer}
        onSave={handleSave}
      />

      {/* Delete Confirmation */}
      <Dialog
        open={!!deleteDialog}
        onOpenChange={(open) => !open && setDeleteDialog(null)}
      >
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              Eliminar Jugador
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {"Estas seguro de que quieres eliminar a "}
            <strong className="text-foreground">{deleteDialog?.name}</strong>
            {"? Esta accion no se puede deshacer."}
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialog(null)}
            >
              Cancelar
            </Button>
            <Button
              onClick={() => deleteDialog && handleDelete(deleteDialog.id)}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? "Eliminando..." : "Eliminar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="border-t border-border bg-[#0d0d14] py-6 text-center text-xs text-muted-foreground">
        TierListMc - Panel de Administracion
      </footer>
    </div>
  )
}
