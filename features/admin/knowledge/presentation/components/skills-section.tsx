"use client"

import { useState, useTransition } from "react"
import { Pencil, Plus } from "lucide-react"
import { Badge } from "@/shared-ui/components/ui/badge"
import { Button } from "@/shared-ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared-ui/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared-ui/components/ui/dialog"
import { Input } from "@/shared-ui/components/ui/input"
import { Label } from "@/shared-ui/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared-ui/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared-ui/components/ui/table"
import { Textarea } from "@/shared-ui/components/ui/textarea"
import { saveSkillItem } from "@/app/(admin)/admin/knowledge/actions"
import { useLanguage } from "@/core/shared/context/language-context"
import type {
  KnowledgeVisibility,
  SkillInventoryItem,
} from "@/features/shared/knowledge/domain/entities/knowledge"
import { KnowledgeDeleteButton, VisibilityBadge, runActionWithToast } from "./knowledge-shared"

const SKILL_CATEGORIES: Record<string, string> = {
  cloud_infra: "Infraestructura TI & Cloud",
  cybersecurity_iam: "Ciberseguridad & IAM",
  endpoints_itsm: "Endpoints & ITSM",
  automation_dev: "Automatización & Desarrollo",
  pos_commercial: "Sistemas POS & Comerciales",
  soft_skills: "Habilidades Blandas",
  general: "General",
}

// * [UI] Gestión CRUD del inventario de habilidades
export function SkillsSection({ skills }: { skills: SkillInventoryItem[] }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<SkillInventoryItem | null>(null)
  const [category, setCategory] = useState("cloud_infra")
  const [visibility, setVisibility] = useState<KnowledgeVisibility>("public_ai")
  const [isPending, startTransition] = useTransition()

  const openCreate = () => {
    setEditing(null)
    setCategory("cloud_infra")
    setVisibility("public_ai")
    setOpen(true)
  }

  const openEdit = (item: SkillInventoryItem) => {
    setEditing(item)
    setCategory(item.category)
    setVisibility(item.visibility)
    setOpen(true)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    formData.set("category", category)
    formData.set("visibility", visibility)
    if (editing) {
      formData.set("id", editing.id)
      formData.set("slug", editing.slug)
    }

    startTransition(async () => {
      const ok = await runActionWithToast(() => saveSkillItem(formData), {
        loadingTitle: "Guardando habilidad...",
        loadingDesc: "Actualizando inventario de competencias.",
        successTitle: "Habilidad guardada",
        successDesc: "Competencia actualizada correctamente.",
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
          <CardTitle>{t("admin.knowledgeView.sections.skillsTitle")}</CardTitle>
          <CardDescription>{t("admin.knowledgeView.sections.skillsDesc")}</CardDescription>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 size-4" />
          {t("admin.knowledgeView.sections.skillsAdd")}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("admin.knowledgeView.table.skill")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.category")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.level")}</TableHead>
                <TableHead>{t("admin.knowledgeView.common.visibility")}</TableHead>
                <TableHead className="text-right">{t("admin.knowledgeView.common.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {skills.map((skill) => (
                <TableRow key={skill.id}>
                  <TableCell>
                    <div className="font-medium">{skill.name}</div>
                    {skill.context_notes && (
                      <div className="text-xs text-muted-foreground">{skill.context_notes}</div>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {SKILL_CATEGORIES[skill.category] ?? skill.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {skill.proficiency_level}
                    {skill.years_of_experience !== null ? ` (${skill.years_of_experience} años)` : ""}
                  </TableCell>
                  <TableCell>
                    <VisibilityBadge visibility={skill.visibility} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(skill)}>
                        <Pencil className="size-4" />
                      </Button>
                      <KnowledgeDeleteButton
                        table="skills_inventory"
                        id={skill.id}
                        label={skill.name}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {skills.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No hay habilidades registradas.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Editar Habilidad" : "Nueva Habilidad"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="skill-name">Nombre</Label>
              <Input id="skill-name" name="name" defaultValue={editing?.name ?? ""} required />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label>Categoría</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(SKILL_CATEGORIES).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="skill-level">Nivel</Label>
                <Input
                  id="skill-level"
                  name="proficiency_level"
                  defaultValue={editing?.proficiency_level ?? "Intermedio"}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="skill-years">Años Exp.</Label>
                <Input
                  id="skill-years"
                  name="years_of_experience"
                  type="number"
                  step="0.5"
                  min={0}
                  defaultValue={editing?.years_of_experience ?? ""}
                />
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
                <Label htmlFor="skill-order">Orden</Label>
                <Input
                  id="skill-order"
                  name="display_order"
                  type="number"
                  min={0}
                  defaultValue={editing?.display_order ?? 0}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="skill-notes">Contexto / Evidencia de uso</Label>
              <Textarea
                id="skill-notes"
                name="context_notes"
                rows={3}
                defaultValue={editing?.context_notes ?? ""}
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
