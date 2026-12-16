"use client"

import { useState, useTransition } from "react"
import { Save } from "lucide-react"
import { Button } from "@/shared-ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared-ui/components/ui/card"
import { Input } from "@/shared-ui/components/ui/input"
import { Label } from "@/shared-ui/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared-ui/components/ui/select"
import { Textarea } from "@/shared-ui/components/ui/textarea"
import { savePersonalProfile } from "@/app/(admin)/admin/knowledge/actions"
import { useLanguage } from "@/core/shared/context/language-context"
import type { KnowledgeVisibility, PersonalProfile } from "@/features/shared/knowledge/domain/entities/knowledge"
import { runActionWithToast } from "./knowledge-shared"

// * [UI] Formulario maestro de identidad y resumen profesional
export function ProfileForm({ profile }: { profile: PersonalProfile | null }) {
  const { t } = useLanguage()
  const [isPending, startTransition] = useTransition()
  const [visibility, setVisibility] = useState<KnowledgeVisibility>(
    profile?.visibility ?? "public_ai"
  )

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    formData.set("visibility", visibility)

    startTransition(async () => {
      await runActionWithToast(() => savePersonalProfile(formData), {
        loadingTitle: "Guardando perfil...",
        loadingDesc: "Actualizando ficha maestra en Supabase.",
        successTitle: "Perfil guardado",
        successDesc: "La información base de Rodrigo fue actualizada.",
      })
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("admin.knowledgeView.sections.profileTitle")}</CardTitle>
        <CardDescription>{t("admin.knowledgeView.sections.profileDesc")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="full_name">Nombre Completo</Label>
              <Input
                id="full_name"
                name="full_name"
                defaultValue={profile?.full_name ?? ""}
                placeholder="Rodrigo Alonso Chavarry Ortiz Arrieta"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="headline">Titular Profesional</Label>
              <Input
                id="headline"
                name="headline"
                defaultValue={profile?.headline ?? ""}
                placeholder="Especialista en Infraestructura TI, Soporte Técnico N2 & Software"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="grid gap-2">
              <Label htmlFor="location">Ubicación</Label>
              <Input id="location" name="location" defaultValue={profile?.location ?? ""} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Correo</Label>
              <Input id="email" name="email" type="email" defaultValue={profile?.email ?? ""} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" name="phone" defaultValue={profile?.phone ?? ""} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="availability_status">Estado / Disponibilidad Actual</Label>
              <Input
                id="availability_status"
                name="availability_status"
                defaultValue={profile?.availability_status ?? ""}
              />
            </div>
            <div className="grid gap-2">
              <Label>Visibilidad para futura IA</Label>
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
          </div>

          <div className="grid gap-2">
            <Label htmlFor="short_bio">Biografía Corta</Label>
            <Textarea
              id="short_bio"
              name="short_bio"
              rows={3}
              defaultValue={profile?.short_bio ?? ""}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="extended_bio">Biografía Extendida (Contexto completo)</Label>
            <Textarea
              id="extended_bio"
              name="extended_bio"
              rows={5}
              defaultValue={profile?.extended_bio ?? ""}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="values_and_work_style">Estilo de Trabajo y Valores</Label>
              <Textarea
                id="values_and_work_style"
                name="values_and_work_style"
                rows={4}
                defaultValue={profile?.values_and_work_style ?? ""}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="career_goals">Metas Profesionales</Label>
              <Textarea
                id="career_goals"
                name="career_goals"
                rows={4}
                defaultValue={profile?.career_goals ?? ""}
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="grid gap-2">
              <Label htmlFor="linkedin">LinkedIn URL</Label>
              <Input
                id="linkedin"
                name="linkedin"
                defaultValue={profile?.social_links?.linkedin ?? ""}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="portfolio">Portafolio URL</Label>
              <Input
                id="portfolio"
                name="portfolio"
                defaultValue={profile?.social_links?.portfolio ?? ""}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="github">GitHub URL</Label>
              <Input
                id="github"
                name="github"
                defaultValue={profile?.social_links?.github ?? ""}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="languages_json">Idiomas (JSON)</Label>
            <Textarea
              id="languages_json"
              name="languages_json"
              rows={3}
              className="font-mono text-xs"
              defaultValue={JSON.stringify(
                profile?.languages ?? [
                  { name: "Español", level: "Nativo" },
                  { name: "Inglés", level: "Intermedio técnico" },
                ],
                null,
                2
              )}
            />
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={isPending}>
              <Save className="mr-2 size-4" />
              {isPending ? "Guardando..." : "Guardar Perfil"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
