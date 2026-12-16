import { createClient } from "@/core/shared/utils/supabase/server"
import type {
  CertificationRecord,
  EducationRecord,
  KnowledgeDocument,
  KnowledgeEntry,
  PersonalKnowledgeBundle,
  PersonalProfile,
  SkillInventoryItem,
  WorkExperience,
} from "../../domain/entities/knowledge"
import { RODRIGO_CV_SEED } from "../seed/rodrigo-cv-seed"

// * [REPOSITORY] Acceso centralizado a las tablas de Base de Conocimiento en Supabase

const EMPTY_BUNDLE: PersonalKnowledgeBundle = {
  profile: null,
  experiences: [],
  education: [],
  certifications: [],
  skills: [],
  entries: [],
  documents: [],
  schemaReady: false,
}

function isMissingTableError(message?: string): boolean {
  if (!message) {
    return false
  }
  const normalized = message.toLowerCase()
  return (
    normalized.includes("does not exist") ||
    normalized.includes("could not find the table") ||
    normalized.includes("schema cache")
  )
}

/**
 * Obtiene todo el conjunto de datos de la base de conocimiento personal.
 */
export async function getPersonalKnowledgeBundle(): Promise<PersonalKnowledgeBundle> {
  try {
    const supabase = await createClient()

    const [
      profileRes,
      expRes,
      eduRes,
      certRes,
      skillsRes,
      entriesRes,
      docsRes,
    ] = await Promise.all([
      supabase
        .from("personal_profile")
        .select("*")
        .eq("profile_key", "primary")
        .maybeSingle(),
      supabase
        .from("work_experiences")
        .select("*")
        .order("display_order", { ascending: true })
        .order("start_date", { ascending: false }),
      supabase
        .from("education")
        .select("*")
        .order("display_order", { ascending: true })
        .order("start_date", { ascending: false }),
      supabase
        .from("certifications")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("skills_inventory")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("knowledge_entries")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("knowledge_documents")
        .select("*")
        .order("created_at", { ascending: false }),
    ])

    const firstError =
      profileRes.error ||
      expRes.error ||
      eduRes.error ||
      certRes.error ||
      skillsRes.error ||
      entriesRes.error ||
      docsRes.error

    if (firstError) {
      if (isMissingTableError(firstError.message)) {
        return {
          ...EMPTY_BUNDLE,
          schemaReady: false,
          schemaError: firstError.message,
        }
      }
      return {
        ...EMPTY_BUNDLE,
        schemaReady: true,
        schemaError: firstError.message,
      }
    }

    return {
      profile: (profileRes.data as PersonalProfile | null) ?? null,
      experiences: (expRes.data as WorkExperience[]) ?? [],
      education: (eduRes.data as EducationRecord[]) ?? [],
      certifications: (certRes.data as CertificationRecord[]) ?? [],
      skills: (skillsRes.data as SkillInventoryItem[]) ?? [],
      entries: (entriesRes.data as KnowledgeEntry[]) ?? [],
      documents: (docsRes.data as KnowledgeDocument[]) ?? [],
      schemaReady: true,
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error inesperado al consultar Supabase"
    return {
      ...EMPTY_BUNDLE,
      schemaReady: false,
      schemaError: message,
    }
  }
}

/**
 * Ejecuta una siembra idempotente en Supabase con la información consolidada de los 3 CVs.
 */
export async function seedPersonalKnowledgeFromCVs(): Promise<{
  success?: boolean
  error?: string
}> {
  try {
    const supabase = await createClient()

    const profileRes = await supabase
      .from("personal_profile")
      .upsert(RODRIGO_CV_SEED.profile, { onConflict: "profile_key" })

    if (profileRes.error) {
      return { error: profileRes.error.message }
    }

    const batchResults = await Promise.all([
      supabase
        .from("work_experiences")
        .upsert(RODRIGO_CV_SEED.experiences, { onConflict: "slug" }),
      supabase
        .from("education")
        .upsert(RODRIGO_CV_SEED.education, { onConflict: "slug" }),
      supabase
        .from("certifications")
        .upsert(RODRIGO_CV_SEED.certifications, { onConflict: "slug" }),
      supabase
        .from("skills_inventory")
        .upsert(RODRIGO_CV_SEED.skills, { onConflict: "slug" }),
      supabase
        .from("knowledge_entries")
        .upsert(RODRIGO_CV_SEED.entries, { onConflict: "slug" }),
      supabase
        .from("knowledge_documents")
        .upsert(RODRIGO_CV_SEED.documents, { onConflict: "slug" }),
    ])

    const batchError = batchResults.find((res) => res.error)?.error
    if (batchError) {
      return { error: batchError.message }
    }

    return { success: true }
  } catch (err: unknown) {
    return {
      error: err instanceof Error ? err.message : "No se pudo ejecutar la carga inicial",
    }
  }
}
