"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/core/shared/utils/supabase/server"
import {
  buildSlug,
  certificationSchema,
  educationSchema,
  knowledgeDocumentSchema,
  knowledgeEntrySchema,
  parseOptionalDate,
  personalProfileSchema,
  skillInventorySchema,
  splitCommaValues,
  splitLines,
  workExperienceSchema,
} from "@/features/shared/knowledge/domain/schemas/knowledge-schemas"
import { seedPersonalKnowledgeFromCVs } from "@/features/shared/knowledge/data/repositories/knowledge-repository"

type ActionResult = { success?: boolean; error?: string }

type KnowledgeTable =
  | "work_experiences"
  | "education"
  | "certifications"
  | "skills_inventory"
  | "knowledge_entries"
  | "knowledge_documents"

async function requireAuthenticatedClient() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return { supabase: null, error: "Sesión no autorizada" }
  }

  return { supabase, error: null }
}

async function saveCollectionRecord(
  table: KnowledgeTable,
  id: string | undefined,
  payload: Record<string, unknown>
): Promise<ActionResult> {
  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? "No autorizado" }
  }

  if (id && id.trim().length > 0) {
    const { error } = await supabase.from(table).update(payload).eq("id", id)
    if (error) {
      return { error: error.message }
    }
  } else {
    const { error } = await supabase.from(table).insert([payload])
    if (error) {
      return { error: error.message }
    }
  }

  revalidatePath("/admin/knowledge")
  revalidatePath("/admin")
  return { success: true }
}

export async function deleteKnowledgeRecord(
  table: KnowledgeTable,
  id: string
): Promise<ActionResult> {
  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? "No autorizado" }
  }

  const { error } = await supabase.from(table).delete().eq("id", id)
  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/knowledge")
  revalidatePath("/admin")
  return { success: true }
}

export async function savePersonalProfile(formData: FormData): Promise<ActionResult> {
  const parsed = personalProfileSchema.safeParse({
    full_name: formData.get("full_name") ?? "",
    headline: formData.get("headline") ?? "",
    short_bio: formData.get("short_bio") ?? "",
    extended_bio: formData.get("extended_bio") ?? "",
    location: formData.get("location") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
    availability_status: formData.get("availability_status") ?? "",
    values_and_work_style: formData.get("values_and_work_style") ?? "",
    career_goals: formData.get("career_goals") ?? "",
    languages_json: formData.get("languages_json") ?? "[]",
    linkedin: formData.get("linkedin") ?? "",
    portfolio: formData.get("portfolio") ?? "",
    github: formData.get("github") ?? "",
    visibility: formData.get("visibility") ?? "public_ai",
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" }
  }

  let languages: Array<{ name: string; level: string }> = []
  try {
    const rawLanguages = JSON.parse(parsed.data.languages_json)
    if (Array.isArray(rawLanguages)) {
      languages = rawLanguages
    }
  } catch {
    return { error: "El formato JSON de idiomas no es válido" }
  }

  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? "No autorizado" }
  }

  const payload = {
    profile_key: "primary",
    full_name: parsed.data.full_name,
    headline: parsed.data.headline,
    short_bio: parsed.data.short_bio,
    extended_bio: parsed.data.extended_bio,
    location: parsed.data.location,
    email: parsed.data.email,
    phone: parsed.data.phone,
    availability_status: parsed.data.availability_status,
    values_and_work_style: parsed.data.values_and_work_style,
    career_goals: parsed.data.career_goals,
    languages,
    social_links: {
      linkedin: parsed.data.linkedin,
      portfolio: parsed.data.portfolio,
      github: parsed.data.github,
      email: parsed.data.email,
      phone: parsed.data.phone,
    },
    visibility: parsed.data.visibility,
  }

  const { error } = await supabase
    .from("personal_profile")
    .upsert(payload, { onConflict: "profile_key" })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/knowledge")
  return { success: true }
}

export async function saveWorkExperience(formData: FormData): Promise<ActionResult> {
  const id = (formData.get("id") as string) || undefined
  const isCurrent = formData.get("is_current") === "on" || formData.get("is_current") === "true"

  const parsed = workExperienceSchema.safeParse({
    id,
    slug: (formData.get("slug") as string) || undefined,
    company: formData.get("company") ?? "",
    client_company: formData.get("client_company") ?? "",
    role: formData.get("role") ?? "",
    employment_type: formData.get("employment_type") ?? "Tiempo completo",
    modality: formData.get("modality") ?? "Híbrido",
    location: formData.get("location") ?? "",
    start_date: formData.get("start_date") ?? "",
    end_date: isCurrent ? null : parseOptionalDate(formData.get("end_date")),
    is_current: isCurrent,
    summary: formData.get("summary") ?? "",
    responsibilities: splitLines(formData.get("responsibilities")),
    achievements: splitLines(formData.get("achievements")),
    technologies: splitCommaValues(formData.get("technologies")),
    visibility: formData.get("visibility") ?? "public_ai",
    display_order: formData.get("display_order") ?? 0,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos de experiencia inválidos" }
  }

  const { id: _id, ...rest } = parsed.data
  const slug = rest.slug?.trim() || `${buildSlug(rest.company)}-${buildSlug(rest.role)}-${Date.now()}`

  return saveCollectionRecord("work_experiences", id, { ...rest, slug })
}

export async function saveEducationRecord(formData: FormData): Promise<ActionResult> {
  const id = (formData.get("id") as string) || undefined
  const isCurrent = formData.get("is_current") === "on" || formData.get("is_current") === "true"

  const parsed = educationSchema.safeParse({
    id,
    slug: (formData.get("slug") as string) || undefined,
    institution: formData.get("institution") ?? "",
    degree: formData.get("degree") ?? "",
    field_of_study: formData.get("field_of_study") ?? "",
    education_level: formData.get("education_level") ?? "Pregrado",
    location: formData.get("location") ?? "",
    start_date: formData.get("start_date") ?? "",
    end_date: isCurrent ? null : parseOptionalDate(formData.get("end_date")),
    is_current: isCurrent,
    description: formData.get("description") ?? "",
    highlights: splitLines(formData.get("highlights")),
    visibility: formData.get("visibility") ?? "public_ai",
    display_order: formData.get("display_order") ?? 0,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos de educación inválidos" }
  }

  const { id: _id, ...rest } = parsed.data
  const slug = rest.slug?.trim() || `${buildSlug(rest.institution)}-${buildSlug(rest.degree)}-${Date.now()}`

  return saveCollectionRecord("education", id, { ...rest, slug })
}

export async function saveCertificationRecord(formData: FormData): Promise<ActionResult> {
  const id = (formData.get("id") as string) || undefined

  const parsed = certificationSchema.safeParse({
    id,
    slug: (formData.get("slug") as string) || undefined,
    name: formData.get("name") ?? "",
    issuer: formData.get("issuer") ?? "",
    issue_date: parseOptionalDate(formData.get("issue_date")),
    expiration_date: parseOptionalDate(formData.get("expiration_date")),
    credential_id: formData.get("credential_id") ?? "",
    credential_url: formData.get("credential_url") ?? "",
    skills: splitCommaValues(formData.get("skills")),
    description: formData.get("description") ?? "",
    visibility: formData.get("visibility") ?? "public_ai",
    display_order: formData.get("display_order") ?? 0,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos de certificación inválidos" }
  }

  const { id: _id, ...rest } = parsed.data
  const slug = rest.slug?.trim() || `${buildSlug(rest.issuer)}-${buildSlug(rest.name)}-${Date.now()}`

  return saveCollectionRecord("certifications", id, { ...rest, slug })
}

export async function saveSkillItem(formData: FormData): Promise<ActionResult> {
  const id = (formData.get("id") as string) || undefined
  const rawYears = formData.get("years_of_experience")

  const parsed = skillInventorySchema.safeParse({
    id,
    slug: (formData.get("slug") as string) || undefined,
    name: formData.get("name") ?? "",
    category: formData.get("category") ?? "general",
    proficiency_level: formData.get("proficiency_level") ?? "Intermedio",
    years_of_experience:
      typeof rawYears === "string" && rawYears.trim().length > 0 ? rawYears : null,
    context_notes: formData.get("context_notes") ?? "",
    visibility: formData.get("visibility") ?? "public_ai",
    display_order: formData.get("display_order") ?? 0,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos de habilidad inválidos" }
  }

  const { id: _id, ...rest } = parsed.data
  const slug = rest.slug?.trim() || `${buildSlug(rest.name)}-${Date.now()}`

  return saveCollectionRecord("skills_inventory", id, { ...rest, slug })
}

export async function saveKnowledgeEntry(formData: FormData): Promise<ActionResult> {
  const id = (formData.get("id") as string) || undefined

  const parsed = knowledgeEntrySchema.safeParse({
    id,
    slug: (formData.get("slug") as string) || undefined,
    title: formData.get("title") ?? "",
    entry_type: formData.get("entry_type") ?? "bio_note",
    content_markdown: formData.get("content_markdown") ?? "",
    tags: splitCommaValues(formData.get("tags")),
    visibility: formData.get("visibility") ?? "public_ai",
    display_order: formData.get("display_order") ?? 0,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos de entrada inválidos" }
  }

  const { id: _id, ...rest } = parsed.data
  const slug = rest.slug?.trim() || `${buildSlug(rest.title)}-${Date.now()}`

  return saveCollectionRecord("knowledge_entries", id, { ...rest, slug })
}

export async function saveKnowledgeDocument(formData: FormData): Promise<ActionResult> {
  const id = (formData.get("id") as string) || undefined
  const file = formData.get("file") as File | null
  let storagePath = (formData.get("existing_storage_path") as string) || ""

  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? "No autorizado" }
  }

  if (file && file.size > 0) {
    const title = (formData.get("title") as string) || "documento"
    const ext = file.name.split(".").pop() || "bin"
    const fileName = `${buildSlug(title)}-${Date.now()}.${ext}`

    const { error: uploadError } = await supabase.storage
      .from("personal-knowledge")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      })

    if (uploadError) {
      return { error: `Error al subir archivo: ${uploadError.message}` }
    }

    storagePath = fileName
  }

  const parsed = knowledgeDocumentSchema.safeParse({
    id,
    slug: (formData.get("slug") as string) || undefined,
    title: formData.get("title") ?? "",
    doc_type: formData.get("doc_type") ?? "cv",
    storage_path: storagePath,
    extracted_text: formData.get("extracted_text") ?? "",
    visibility: formData.get("visibility") ?? "private",
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos de documento inválidos" }
  }

  const { id: _id, ...rest } = parsed.data
  const slug = rest.slug?.trim() || `${buildSlug(rest.title)}-${Date.now()}`

  return saveCollectionRecord("knowledge_documents", id, { ...rest, slug })
}

export async function runSeedFromCVs(): Promise<ActionResult> {
  const { supabase, error: authError } = await requireAuthenticatedClient()
  if (!supabase || authError) {
    return { error: authError ?? "No autorizado" }
  }

  const result = await seedPersonalKnowledgeFromCVs()
  if (result.error) {
    return { error: result.error }
  }

  revalidatePath("/admin/knowledge")
  revalidatePath("/admin")
  return { success: true }
}
