"use client"

import { useTransition } from "react"
import { Trash } from "lucide-react"
import { Badge } from "@/shared-ui/components/ui/badge"
import { Button } from "@/shared-ui/components/ui/button"
import { toast } from "@/shared-ui/components/ui/sileo"
import { useLanguage } from "@/core/shared/context/language-context"
import { deleteKnowledgeRecord } from "@/app/(admin)/admin/knowledge/actions"
import type { KnowledgeVisibility } from "@/features/shared/knowledge/domain/entities/knowledge"

// * [HELPER] Ejecuta una Server Action con notificaciones Sileo estandarizadas
export async function runActionWithToast(
  action: () => Promise<{ success?: boolean; error?: string }>,
  messages: {
    loadingTitle: string
    loadingDesc: string
    successTitle: string
    successDesc: string
    errorTitle?: string
  }
): Promise<boolean> {
  let succeeded = false

  const promise = async () => {
    const result = await action()
    if (result?.error) {
      throw new Error(result.error)
    }
    succeeded = true
    return result
  }

  try {
    await toast.promise(promise(), {
      loading: {
        title: messages.loadingTitle,
        description: messages.loadingDesc,
      },
      success: {
        title: messages.successTitle,
        description: messages.successDesc,
      },
      error: (err: unknown) => ({
        title: messages.errorTitle ?? "Error en la operación",
        description: err instanceof Error ? err.message : "No se pudo completar la acción.",
      }),
    })
  } catch {
    return false
  }

  return succeeded
}

export function VisibilityBadge({ visibility }: { visibility: KnowledgeVisibility }) {
  const { t } = useLanguage()

  if (visibility === "public_ai") {
    return <Badge variant="secondary">{t("admin.knowledgeView.common.publicAi")}</Badge>
  }

  return <Badge variant="outline">{t("admin.knowledgeView.common.private")}</Badge>
}

export function KnowledgeDeleteButton({
  table,
  id,
  label,
}: {
  table:
    | "work_experiences"
    | "education"
    | "certifications"
    | "skills_inventory"
    | "knowledge_entries"
    | "knowledge_documents"
  id: string
  label: string
}) {
  const [isPending, startTransition] = useTransition()

  const handleDelete = () => {
    if (!confirm(`¿Eliminar "${label}" de forma permanente?`)) {
      return
    }

    startTransition(async () => {
      await runActionWithToast(() => deleteKnowledgeRecord(table, id), {
        loadingTitle: "Eliminando...",
        loadingDesc: `Eliminando "${label}".`,
        successTitle: "Registro eliminado",
        successDesc: `"${label}" fue eliminado correctamente.`,
      })
    })
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className="text-destructive hover:text-destructive"
      onClick={handleDelete}
      disabled={isPending}
      title="Eliminar"
    >
      <Trash className="size-4" />
      <span className="sr-only">Eliminar</span>
    </Button>
  )
}
