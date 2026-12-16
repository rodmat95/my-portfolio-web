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
import { Switch } from "@/shared-ui/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared-ui/components/ui/table"
import { Textarea } from "@/shared-ui/components/ui/textarea"
import { saveCertificationRecord, saveEducationRecord } from "@/app/(admin)/admin/knowledge/actions"
import { useLanguage } from "@/core/shared/context/language-context"
import type {
  CertificationRecord,
  EducationRecord,
  KnowledgeVisibility,
} from "@/features/shared/knowledge/domain/entities/knowledge"
import { KnowledgeDeleteButton, VisibilityBadge, runActionWithToast } from "./knowledge-shared"

// * [UI] Gestión de formación académica y certificaciones
export function AcademicSection({
  education,
  certifications,
}: {
  education: EducationRecord[]
  certifications: CertificationRecord[]
}) {
  const { t } = useLanguage()
  const [eduOpen, setEduOpen] = useState(false)
  const [editingEdu, setEditingEdu] = useState<EducationRecord | null>(null)
  const [eduCurrent, setEduCurrent] = useState(false)
  const [eduVisibility, setEduVisibility] = useState<KnowledgeVisibility>("public_ai")

  const [certOpen, setCertOpen] = useState(false)
  const [editingCert, setEditingCert] = useState<CertificationRecord | null>(null)
  const [certVisibility, setCertVisibility] = useState<KnowledgeVisibility>("public_ai")

  const [isPending, startTransition] = useTransition()

  const handleEducationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    formData.set("is_current", String(eduCurrent))
    formData.set("visibility", eduVisibility)
    if (editingEdu) {
      formData.set("id", editingEdu.id)
      formData.set("slug", editingEdu.slug)
    }

    startTransition(async () => {
      const ok = await runActionWithToast(() => saveEducationRecord(formData), {
        loadingTitle: "Guardando estudio...",
        loadingDesc: "Actualizando historial académico.",
        successTitle: "Estudio guardado",
        successDesc: "Registro académico guardado correctamente.",
      })
      if (ok) {
        setEduOpen(false)
      }
    })
  }

  const handleCertificationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    formData.set("visibility", certVisibility)
    if (editingCert) {
      formData.set("id", editingCert.id)
      formData.set("slug", editingCert.slug)
    }

    startTransition(async () => {
      const ok = await runActionWithToast(() => saveCertificationRecord(formData), {
        loadingTitle: "Guardando certificación...",
        loadingDesc: "Actualizando credenciales.",
        successTitle: "Certificación guardada",
        successDesc: "Certificación guardada correctamente.",
      })
      if (ok) {
        setCertOpen(false)
      }
    })
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle>{t("admin.knowledgeView.sections.educationTitle")}</CardTitle>
            <CardDescription>{t("admin.knowledgeView.sections.educationDesc")}</CardDescription>
          </div>
          <Button
            onClick={() => {
              setEditingEdu(null)
              setEduCurrent(false)
              setEduVisibility("public_ai")
              setEduOpen(true)
            }}
          >
            <Plus className="mr-2 size-4" />
            {t("admin.knowledgeView.sections.educationAdd")}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("admin.knowledgeView.table.degree")}</TableHead>
                  <TableHead>{t("admin.knowledgeView.table.institution")}</TableHead>
                  <TableHead>{t("admin.knowledgeView.table.period")}</TableHead>
                  <TableHead>{t("admin.knowledgeView.common.visibility")}</TableHead>
                  <TableHead className="text-right">{t("admin.knowledgeView.common.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {education.map((edu) => (
                  <TableRow key={edu.id}>
                    <TableCell className="font-medium">
                      <div>{edu.degree}</div>
                      <div className="text-xs text-muted-foreground">{edu.education_level}</div>
                    </TableCell>
                    <TableCell>{edu.institution}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {edu.start_date} — {edu.is_current ? "Actualidad" : edu.end_date ?? "-"}
                    </TableCell>
                    <TableCell>
                      <VisibilityBadge visibility={edu.visibility} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setEditingEdu(edu)
                            setEduCurrent(edu.is_current)
                            setEduVisibility(edu.visibility)
                            setEduOpen(true)
                          }}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <KnowledgeDeleteButton table="education" id={edu.id} label={edu.degree} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {education.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-20 text-center text-muted-foreground">
                      No hay estudios registrados.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle>{t("admin.knowledgeView.sections.certificationsTitle")}</CardTitle>
            <CardDescription>{t("admin.knowledgeView.sections.certificationsDesc")}</CardDescription>
          </div>
          <Button
            onClick={() => {
              setEditingCert(null)
              setCertVisibility("public_ai")
              setCertOpen(true)
            }}
          >
            <Plus className="mr-2 size-4" />
            {t("admin.knowledgeView.sections.certificationsAdd")}
           </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("admin.knowledgeView.table.certification")}</TableHead>
                  <TableHead>{t("admin.knowledgeView.table.issuer")}</TableHead>
                  <TableHead>{t("admin.knowledgeView.table.skills")}</TableHead>
                  <TableHead>{t("admin.knowledgeView.common.visibility")}</TableHead>
                  <TableHead className="text-right">{t("admin.knowledgeView.common.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {certifications.map((cert) => (
                  <TableRow key={cert.id}>
                    <TableCell className="font-medium">{cert.name}</TableCell>
                    <TableCell>{cert.issuer}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {cert.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-[11px]">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <VisibilityBadge visibility={cert.visibility} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setEditingCert(cert)
                            setCertVisibility(cert.visibility)
                            setCertOpen(true)
                          }}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <KnowledgeDeleteButton
                          table="certifications"
                          id={cert.id}
                          label={cert.name}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {certifications.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-20 text-center text-muted-foreground">
                      No hay certificaciones registradas.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={eduOpen} onOpenChange={setEduOpen}>
        <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingEdu ? "Editar Estudio" : "Nuevo Estudio"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEducationSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="edu-inst">Institución</Label>
              <Input
                id="edu-inst"
                name="institution"
                defaultValue={editingEdu?.institution ?? ""}
                required
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="edu-degree">Título / Carrera</Label>
                <Input
                  id="edu-degree"
                  name="degree"
                  defaultValue={editingEdu?.degree ?? ""}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edu-level">Nivel</Label>
                <Input
                  id="edu-level"
                  name="education_level"
                  defaultValue={editingEdu?.education_level ?? "Pregrado"}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="edu-field">Área de Estudio</Label>
                <Input
                  id="edu-field"
                  name="field_of_study"
                  defaultValue={editingEdu?.field_of_study ?? ""}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edu-loc">Ubicación</Label>
                <Input
                  id="edu-loc"
                  name="location"
                  defaultValue={editingEdu?.location ?? "Lima, Perú"}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="edu-start">Inicio</Label>
                <Input
                  id="edu-start"
                  name="start_date"
                  type="date"
                  defaultValue={editingEdu?.start_date ?? ""}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edu-end">Fin</Label>
                <Input
                  id="edu-end"
                  name="end_date"
                  type="date"
                  defaultValue={editingEdu?.end_date ?? ""}
                  disabled={eduCurrent}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3 pt-4">
                <Switch checked={eduCurrent} onCheckedChange={setEduCurrent} id="edu-current" />
                <Label htmlFor="edu-current">En curso</Label>
              </div>
              <div className="grid gap-2">
                <Label>Visibilidad</Label>
                <Select
                  value={eduVisibility}
                  onValueChange={(value) => setEduVisibility(value as KnowledgeVisibility)}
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
                <Label htmlFor="edu-order">Orden</Label>
                <Input
                  id="edu-order"
                  name="display_order"
                  type="number"
                  min={0}
                  defaultValue={editingEdu?.display_order ?? 0}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edu-desc">Descripción</Label>
              <Textarea
                id="edu-desc"
                name="description"
                rows={3}
                defaultValue={editingEdu?.description ?? ""}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edu-high">Aspectos Destacados (uno por línea)</Label>
              <Textarea
                id="edu-high"
                name="highlights"
                rows={3}
                defaultValue={editingEdu?.highlights.join("\n") ?? ""}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEduOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Guardando..." : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={certOpen} onOpenChange={setCertOpen}>
        <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCert ? "Editar Certificación" : "Nueva Certificación"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCertificationSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="cert-name">Nombre</Label>
              <Input
                id="cert-name"
                name="name"
                defaultValue={editingCert?.name ?? ""}
                required
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="cert-issuer">Emisor</Label>
                <Input
                  id="cert-issuer"
                  name="issuer"
                  defaultValue={editingCert?.issuer ?? ""}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cert-id">ID Credencial</Label>
                <Input
                  id="cert-id"
                  name="credential_id"
                  defaultValue={editingCert?.credential_id ?? ""}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="cert-date">Fecha Emisión</Label>
                <Input
                  id="cert-date"
                  name="issue_date"
                  type="date"
                  defaultValue={editingCert?.issue_date ?? ""}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cert-url">URL Verificación</Label>
                <Input
                  id="cert-url"
                  name="credential_url"
                  defaultValue={editingCert?.credential_url ?? ""}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label>Visibilidad</Label>
                <Select
                  value={certVisibility}
                  onValueChange={(value) => setCertVisibility(value as KnowledgeVisibility)}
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
                <Label htmlFor="cert-order">Orden</Label>
                <Input
                  id="cert-order"
                  name="display_order"
                  type="number"
                  min={0}
                  defaultValue={editingCert?.display_order ?? 0}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cert-skills">Habilidades (separadas por coma)</Label>
              <Input
                id="cert-skills"
                name="skills"
                defaultValue={editingCert?.skills.join(", ") ?? ""}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cert-desc">Descripción</Label>
              <Textarea
                id="cert-desc"
                name="description"
                rows={3}
                defaultValue={editingCert?.description ?? ""}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCertOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Guardando..." : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
