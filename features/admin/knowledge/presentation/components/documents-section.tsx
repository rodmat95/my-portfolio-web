"use client"

import { useState, useTransition } from "react"
import { FileText, Pencil, Plus } from "lucide-react"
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
import { saveKnowledgeDocument } from "@/app/(admin)/admin/knowledge/actions"
import { useLanguage } from "@/core/shared/context/language-context"
import type {
  KnowledgeDocument,
  KnowledgeDocumentType,
  KnowledgeVisibility,
} from "@/features/shared/knowledge/domain/entities/knowledge"
import { KnowledgeDeleteButton, VisibilityBadge, runActionWithToast } from "./knowledge-shared"

const DOC_TYPES: Record<KnowledgeDocumentType, string> = {
  cv: "Curriculum Vitae",
  certificate: "Certificado",
  transcript: "Constancia / Record",
  notes: "Notas",
  other: "Otro",
}

// * [UI] Gestión de documentos fuente (CVs, certificados) en bucket privado
export function DocumentsSection({ documents }: { documents: KnowledgeDocument[] }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<KnowledgeDocument | null>(null)
  const [docType, setDocType] = useState<KnowledgeDocumentType>("cv")
  const [visibility, setVisibility] = useState<KnowledgeVisibility>("private")
  const [isPending, startTransition] = useTransition()

  const openCreate = () => {
    setEditing(null)
    setDocType("cv")
    setVisibility("private")
    setOpen(true)
  }

  const openEdit = (item: KnowledgeDocument) => {
    setEditing(item)
    setDocType(item.doc_type)
    setVisibility(item.visibility)
    setOpen(true)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    formData.set("doc_type", docType)
    formData.set("visibility", visibility)
    if (editing) {
      formData.set("id", editing.id)
      formData.set("slug", editing.slug)
      formData.set("existing_storage_path", editing.storage_path)
    }

    startTransition(async () => {
      const ok = await runActionWithToast(() => saveKnowledgeDocument(formData), {
        loadingTitle: "Guardando documento...",
        loadingDesc: "Subiendo archivo y actualizando registro.",
        successTitle: "Documento guardado",
        successDesc: "Documento registrado correctamente.",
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
          <CardTitle>{t("admin.knowledgeView.sections.documentsTitle")}</CardTitle>
          <CardDescription>{t("admin.knowledgeView.sections.documentsDesc")}</CardDescription>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 size-4" />
          {t("admin.knowledgeView.sections.documentsAdd")}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("admin.knowledgeView.table.title")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.type")}</TableHead>
                <TableHead>{t("admin.knowledgeView.table.storageFile")}</TableHead>
                <TableHead>{t("admin.knowledgeView.common.visibility")}</TableHead>
                <TableHead className="text-right">{t("admin.knowledgeView.common.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <FileText className="size-4 text-muted-foreground" />
                      <span>{doc.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{DOC_TYPES[doc.doc_type] ?? doc.doc_type}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {doc.storage_path || "Solo texto / referencia"}
                  </TableCell>
                  <TableCell>
                    <VisibilityBadge visibility={doc.visibility} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(doc)}>
                        <Pencil className="size-4" />
                      </Button>
                      <KnowledgeDeleteButton
                        table="knowledge_documents"
                        id={doc.id}
                        label={doc.title}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {documents.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No hay documentos registrados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Editar Documento" : "Nuevo Documento"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="doc-title">Título</Label>
              <Input id="doc-title" name="title" defaultValue={editing?.title ?? ""} required />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label>Tipo</Label>
                <Select
                  value={docType}
                  onValueChange={(value) => setDocType(value as KnowledgeDocumentType)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(DOC_TYPES).map(([key, label]) => (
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
                    <SelectItem value="private">Privado</SelectItem>
                    <SelectItem value="public_ai">IA Pública</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="doc-file">Archivo (PDF, MD, DOCX — Opcional)</Label>
              <Input id="doc-file" name="file" type="file" />
              {editing?.storage_path && (
                <p className="text-xs text-muted-foreground">
                  Archivo actual: {editing.storage_path}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="doc-text">Texto extraído / Resumen indexable</Label>
              <Textarea
                id="doc-text"
                name="extracted_text"
                rows={6}
                defaultValue={editing?.extracted_text ?? ""}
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
