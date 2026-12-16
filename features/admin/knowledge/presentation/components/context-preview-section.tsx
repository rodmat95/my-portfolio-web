"use client"

import { useMemo, useState } from "react"
import { Check, Copy, Download } from "lucide-react"
import { Button } from "@/shared-ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared-ui/components/ui/card"
import { Label } from "@/shared-ui/components/ui/label"
import { Switch } from "@/shared-ui/components/ui/switch"
import { useLanguage } from "@/core/shared/context/language-context"
import type { PersonalKnowledgeBundle } from "@/features/shared/knowledge/domain/entities/knowledge"
import {
  filterKnowledgeBundle,
  serializeKnowledgeToMarkdown,
} from "@/features/shared/knowledge/domain/services/context-serializer"

// * [UI] Vista previa del contexto consolidado listo para consumo futuro por un agente de IA
export function ContextPreviewSection({ bundle }: { bundle: PersonalKnowledgeBundle }) {
  const { t } = useLanguage()
  const [includePrivate, setIncludePrivate] = useState(false)
  const [format, setFormat] = useState<"markdown" | "json">("markdown")
  const [copied, setCopied] = useState(false)

  const content = useMemo(() => {
    if (format === "markdown") {
      return serializeKnowledgeToMarkdown(bundle, { includePrivate })
    }

    return JSON.stringify(filterKnowledgeBundle(bundle, { includePrivate }), null, 2)
  }, [bundle, format, includePrivate])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleDownload = () => {
    const ext = format === "markdown" ? "md" : "json"
    const mime = format === "markdown" ? "text/markdown" : "application/json"
    const blob = new Blob([content], { type: mime })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `rodrigo-chavarry-knowledge.${ext}`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <CardTitle>{t("admin.knowledgeView.sections.previewTitle")}</CardTitle>
          <CardDescription>{t("admin.knowledgeView.sections.previewDesc")}</CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Switch
              id="include-private"
              checked={includePrivate}
              onCheckedChange={setIncludePrivate}
            />
            <Label htmlFor="include-private" className="text-xs">
              Incluir registros privados
            </Label>
          </div>

          <div className="flex rounded-md border p-0.5">
            <Button
              size="sm"
              variant={format === "markdown" ? "secondary" : "ghost"}
              onClick={() => setFormat("markdown")}
            >
              Markdown
            </Button>
            <Button
              size="sm"
              variant={format === "json" ? "secondary" : "ghost"}
              onClick={() => setFormat("json")}
            >
              JSON
            </Button>
          </div>

          <Button variant="outline" size="sm" onClick={handleCopy} disabled={!content}>
            {copied ? <Check className="mr-2 size-4" /> : <Copy className="mr-2 size-4" />}
            {copied ? "Copiado" : "Copiar"}
          </Button>

          <Button variant="outline" size="sm" onClick={handleDownload} disabled={!content}>
            <Download className="mr-2 size-4" />
            Descargar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <pre className="max-h-[620px] overflow-auto rounded-md border bg-muted/40 p-4 text-xs leading-relaxed whitespace-pre-wrap">
          {content || "Aún no hay información cargada para generar el contexto."}
        </pre>
      </CardContent>
    </Card>
  )
}
