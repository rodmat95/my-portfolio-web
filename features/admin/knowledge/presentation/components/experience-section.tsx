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
import { Switch } from "@/shared-ui/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared-ui/components/ui/table"
import { Textarea } from "@/shared-ui/components/ui/textarea"
import { saveWorkExperience } from "@/app/(admin)/admin/knowledge/actions"
import { useLanguage } from "@/core/shared/context/language-context"
import type {
  KnowledgeVisibility,
  WorkExperience,
} from "@/features/shared/knowledge/domain/entities/knowledge"
import { KnowledgeDeleteButton, VisibilityBadge, runActionWithToast } from "./knowledge-shared"

// * [UI] Gestión CRUD del historial laboral
export function ExperienceSection({ experiences }: { experiences: WorkExperience[] }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<WorkExperience | null>(null)
  const [isCurrent, setIsCurrent] = useState(false)
  const [visibility, setVisibility] = useState<KnowledgeVisibility>("public_ai")
  const [isPending, startTransition] = useTransition()

  const openCreate = () => {
    setEditing(null)
    setIsCurrent(false)
    setVisibility("public_ai")
    setOpen(true)
  }

  const openEdit = (item: WorkExperience) => {
    setEditing(item)
    setIsCurrent(item.is_current)
    setVisibility(item.visibility)
    setOpen(true)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    formData.set("is_current", String(isCurrent))
    formData.set("visibility", visibility)
    if (editing) {
      formData.set("id", editing.id)
      formData.set("slug", editing.slug)
    }

    startTransition(async () => {
      const ok = await runActionWithToast(() => saveWorkExperience(formData), {
        loadingTitle: "Guardando experiencia...",
        loadingDesc: "Actualizando historial laboral en Supabase.",
        successTitle: "Experiencia guardada",
        successDesc: "El registro laboral se guardó correctamente.",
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
          <CardTitle>{t("admin.knowledgeView.sections.experienceTitle")}</CardTitle>
          <CardDescription>{t("admin.knowledgeView.sections.experienceDesc")}</CardDescription>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 size-4" />
          {t("admin.knowledgeView.sections.experienceAdd")}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("admin.knowledgeView.table.role")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.companyClient")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.period")}</TableHead>
                <TableHead>{t("admin.knowledgeView.common.visibility")}</TableHead>
                <TableHead className="text-right">{t("admin.knowledgeView.common.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {experiences.map((exp) => (
                <TableRow key={exp.id}>
                  <TableCell className="font-medium">
                    <div>{exp.role}</div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {exp.technologies.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="outline" className="text-[11px]">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>{exp.company}</div>
                    {exp.client_company && (
                      <div className="text-xs text-muted-foreground">
                        Cliente: {exp.client_company}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {exp.start_date} — {exp.is_current ? "Actualidad" : exp.end_date ?? "-"}
                  </TableCell>
                  <TableCell>
                    <VisibilityBadge visibility={exp.visibility} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(exp)}>
                        <Pencil className="size-4" />
                        <span className="sr-only">Editar</span>
                      </Button>
                      <KnowledgeDeleteButton
                        table="work_experiences"
                        id={exp.id}
                        label={`${exp.role} (${exp.company})`}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {experiences.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No hay experiencias registradas aún.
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
            <DialogTitle>{editing ? "Editar Experiencia" : "Nueva Experiencia"}</DialogTitle>
            <DialogDescription>
              Incluye logros cuantificables (porcentajes, cantidades, SLA) para enriquecer futuras respuestas de IA.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="exp-role">Rol / Cargo</Label>
                <Input id="exp-role" name="role" defaultValue={editing?.role ?? ""} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="exp-company">Empresa</Label>
                <Input
                  id="exp-company"
                  name="company"
                  defaultValue={editing?.company ?? ""}
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="exp-client">Cliente (Opcional)</Label>
                <Input
                  id="exp-client"
                  name="client_company"
                  defaultValue={editing?.client_company ?? ""}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="exp-type">Tipo</Label>
                <Input
                  id="exp-type"
                  name="employment_type"
                  defaultValue={editing?.employment_type ?? "Tiempo completo"}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="exp-modality">Modalidad</Label>
                <Input
                  id="exp-modality"
                  name="modality"
                  defaultValue={editing?.modality ?? "Híbrido"}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="exp-location">Ubicación</Label>
                <Input
                  id="exp-location"
                  name="location"
                  defaultValue={editing?.location ?? "Lima, Perú"}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="exp-start">Fecha Inicio</Label>
                <Input
                  id="exp-start"
                  name="start_date"
                  type="date"
                  defaultValue={editing?.start_date ?? ""}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="exp-end">Fecha Fin</Label>
                <Input
                  id="exp-end"
                  name="end_date"
                  type="date"
                  defaultValue={editing?.end_date ?? ""}
                  disabled={isCurrent}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3 pt-4">
                <Switch checked={isCurrent} onCheckedChange={setIsCurrent} id="exp-current" />
                <Label htmlFor="exp-current">Trabajo actual</Label>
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
                <Label htmlFor="exp-order">Orden</Label>
                <Input
                  id="exp-order"
                  name="display_order"
                  type="number"
                  min={0}
                  defaultValue={editing?.display_order ?? 0}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="exp-summary">Resumen</Label>
              <Textarea
                id="exp-summary"
                name="summary"
                rows={2}
                defaultValue={editing?.summary ?? ""}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="exp-resp">Responsabilidades (una por línea)</Label>
              <Textarea
                id="exp-resp"
                name="responsibilities"
                rows={4}
                defaultValue={editing?.responsibilities.join("\n") ?? ""}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="exp-ach">Logros e Impacto (uno por línea)</Label>
              <Textarea
                id="exp-ach"
                name="achievements"
                rows={3}
                defaultValue={editing?.achievements.join("\n") ?? ""}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="exp-tech">Tecnologías y Herramientas (separadas por coma)</Label>
              <Input
                id="exp-tech"
                name="technologies"
                defaultValue={editing?.technologies.join(", ") ?? ""}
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
