"use client"

import { useTransition } from "react"
import { AlertTriangle, DatabaseZap } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/shared-ui/components/ui/alert"
import { Button } from "@/shared-ui/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared-ui/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared-ui/components/ui/tabs"
import { useLanguage } from "@/core/shared/context/language-context"
import { runSeedFromCVs } from "@/app/(admin)/admin/knowledge/actions"
import type { PersonalKnowledgeBundle } from "@/features/shared/knowledge/domain/entities/knowledge"
import { AcademicSection } from "./academic-section"
import { ContextPreviewSection } from "./context-preview-section"
import { DocumentsSection } from "./documents-section"
import { EntriesSection } from "./entries-section"
import { ExperienceSection } from "./experience-section"
import { runActionWithToast } from "./knowledge-shared"
import { ProfileForm } from "./profile-form"
import { SkillsSection } from "./skills-section"

// * [UI] Vista principal de administración de Base de Conocimiento Personal
export function KnowledgeHubView({ bundle }: { bundle: PersonalKnowledgeBundle }) {
  const { t } = useLanguage()
  const [isSeeding, startSeedTransition] = useTransition()

  const handleSeed = () => {
    if (!confirm(t("admin.knowledgeView.seedConfirm"))) {
      return
    }

    startSeedTransition(async () => {
      await runActionWithToast(() => runSeedFromCVs(), {
        loadingTitle: "Sembrando base de conocimiento...",
        loadingDesc: "Insertando perfil, experiencia, estudios, certificaciones, skills e historias.",
        successTitle: "Seed aplicada correctamente",
        successDesc: "Toda la información ya está almacenada en Supabase.",
      })
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {t("admin.knowledgeView.title")}
          </h1>
          <p className="text-muted-foreground">{t("admin.knowledgeView.subtitle")}</p>
        </div>

        <Button onClick={handleSeed} disabled={isSeeding || !bundle.schemaReady} variant="outline">
          <DatabaseZap className="mr-2 size-4" />
          {isSeeding ? t("admin.knowledgeView.seedingButton") : t("admin.knowledgeView.seedButton")}
        </Button>
      </div>

      {!bundle.schemaReady && (
        <Alert variant="destructive">
          <AlertTriangle className="size-4" />
          <AlertTitle>{t("admin.knowledgeView.schemaMissingTitle")}</AlertTitle>
          <AlertDescription>
            Ejecuta primero{" "}
            <code>core/shared/utils/supabase/knowledge_schema.sql</code> (y opcionalmente{" "}
            <code>core/shared/utils/supabase/knowledge_seed.sql</code>) en el SQL Editor de Supabase.
            {bundle.schemaError ? ` Detalle: ${bundle.schemaError}` : ""}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t("admin.knowledgeView.stats.experiences")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bundle.experiences.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t("admin.knowledgeView.stats.academic")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {bundle.education.length + bundle.certifications.length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t("admin.knowledgeView.stats.skills")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bundle.skills.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t("admin.knowledgeView.stats.entries")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bundle.entries.length}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="flex h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="profile">{t("admin.knowledgeView.tabs.profile")}</TabsTrigger>
          <TabsTrigger value="experience">{t("admin.knowledgeView.tabs.experience")}</TabsTrigger>
          <TabsTrigger value="academic">{t("admin.knowledgeView.tabs.academic")}</TabsTrigger>
          <TabsTrigger value="skills">{t("admin.knowledgeView.tabs.skills")}</TabsTrigger>
          <TabsTrigger value="entries">{t("admin.knowledgeView.tabs.entries")}</TabsTrigger>
          <TabsTrigger value="documents">{t("admin.knowledgeView.tabs.documents")}</TabsTrigger>
          <TabsTrigger value="preview">{t("admin.knowledgeView.tabs.preview")}</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4">
          <ProfileForm profile={bundle.profile} />
        </TabsContent>
        <TabsContent value="experience" className="mt-4">
          <ExperienceSection experiences={bundle.experiences} />
        </TabsContent>
        <TabsContent value="academic" className="mt-4">
          <AcademicSection
            education={bundle.education}
            certifications={bundle.certifications}
          />
        </TabsContent>
        <TabsContent value="skills" className="mt-4">
          <SkillsSection skills={bundle.skills} />
        </TabsContent>
        <TabsContent value="entries" className="mt-4">
          <EntriesSection entries={bundle.entries} />
        </TabsContent>
        <TabsContent value="documents" className="mt-4">
          <DocumentsSection documents={bundle.documents} />
        </TabsContent>
        <TabsContent value="preview" className="mt-4">
          <ContextPreviewSection bundle={bundle} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
