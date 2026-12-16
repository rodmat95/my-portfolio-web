"use client"

import { useState, useTransition } from "react"
import { Pencil, Plus } from "lucide-react"
import { Badge } from "@/shared-ui/components/ui/badge"
import { Button } from "@/shared-ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared-ui/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared-ui/components/ui/dialog"
import { Input } from "@/shared-ui/components/ui/input"
import { Label } from "@/shared-ui/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared-ui/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared-ui/components/ui/table"
import { Textarea } from "@/shared-ui/components/ui/textarea"
import { saveKnowledgeEntry } from "@/app/(admin)/admin/knowledge/actions"
import { useLanguage } from "@/core/shared/context/language-context"
import type {
  KnowledgeEntry,
  KnowledgeEntryType,
  KnowledgeVisibility,
} from "@/features/shared/knowledge/domain/entities/knowledge"
import { KnowledgeDeleteButton, VisibilityBadge, runActionWithToast } from "./knowledge-shared"

const ENTRY_TYPE_LABELS: Record<KnowledgeEntryType, string> = {
  story_star: "Historia STAR",
  faq: "Pregunta Frecuente (FAQ)",
  bio_note: "Nota Biográfica",
  philosophy: "Filosofía / Enfoque",
  milestone: "Hito",
  preference: "Preferencia Laboral",
  project_context: "Contexto de Proyecto",
}

// * [UI] Gestión CRUD de relatos STAR, FAQs y notas narrativas para IA
export function EntriesSection({ entries }: { entries: KnowledgeEntry[] }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<KnowledgeEntry | null>(null)
  const [entryType, setEntryType] = useState<KnowledgeEntryType>("story_star")
  const [visibility, setVisibility] = useState<KnowledgeVisibility>("public_ai")
  const [isPending, startTransition] = useTransition()

  const openCreate = () => {
    setEditing(null)
    setEntryType("story_star")
    setVisibility("public_ai")
    setOpen(true)
  }

  const openEdit = (item: KnowledgeEntry) => {
    setEditing(item)
    setEntryType(item.entry_type)
    setVisibility(item.visibility)
    setOpen(true)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    formData.set("entry_type", entryType)
    formData.set("visibility", visibility)
    if (editing) {
      formData.set("id", editing.id)
      formData.set("slug", editing.slug)
    }

    startTransition(async () => {
      const ok = await runActionWithToast(() => saveKnowledgeEntry(formData), {
        loadingTitle: "Guardando entrada...",
        loadingDesc: "Actualizando base narrativa para IA.",
        successTitle: "Entrada guardada",
        successDesc: "El bloque de contexto se guardó correctamente.",
      })
      if (ok) {
        setOpen(false)
      }
    })
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>{t("admin.knowledgeView.sections.entriesTitle")}</CardTitle>
          <CardDescription>{t("admin.knowledgeView.sections.entriesDesc")}</CardDescription>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 size-4" />
          {t("admin.knowledgeView.sections.entriesAdd")}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("admin.knowledgeView.table.title")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.type")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.tags")}</TableHead>
                <TableHead>{t("admin.knowledgeView.common.visibility")}</TableHead>
                <TableHead className="text-right">{t("admin.knowledgeView.common.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium">{entry.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {ENTRY_TYPE_LABELS[entry.entry_type] ?? entry.entry_type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {entry.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[11px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <VisibilityBadge visibility={entry.visibility} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(entry)}>
                        <Pencil className="size-4" />
                      </Button>
                      <KnowledgeDeleteButton
                        table="knowledge_entries"
                        id={entry.id}
                        label={entry.title}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {entries.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No hay entradas narrativas registradas.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Editar Entrada" : "Nueva Entrada de Contexto"}</DialogTitle>
            <DialogDescription>
              Usa Markdown claro. Este contenido alimentará directamente las respuestas narrativas del futuro agente.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="entry-title">Título</Label>
              <Input
                id="entry-title"
                name="title"
                defaultValue={editing?.title ?? ""}
                required
              />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="grid gap-2">
                <Label>Tipo de Entrada</Label>
                <Select
                  value={entryType}
                  onValueChange={(value) => setEntryType(value as KnowledgeEntryType)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(ENTRY_TYPE_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Visibilidad</Label>
                <Select
                  value={visibility}
                  onValueChange={(value) => setVisibility(value as KnowledgeVisibility)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public_ai">IA Pública</SelectItem>
                    <SelectItem value="private">Privado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="entry-order">Orden</Label>
                <Input
                  id="entry-order"
                  name="display_order"
                  type="number"
                  min={0}
                  defaultValue={editing?.display_order ?? 0}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="entry-content">Contenido (Markdown)</Label>
              <Textarea
                id="entry-content"
                name="content_markdown"
                rows={8}
                defaultValue={editing?.content_markdown ?? ""}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="entry-tags">Etiquetas (separadas por coma)</Label>
              <Input
                id="entry-tags"
                name="tags"
                defaultValue={editing?.tags.join(", ") ?? ""}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Guardando..." : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
