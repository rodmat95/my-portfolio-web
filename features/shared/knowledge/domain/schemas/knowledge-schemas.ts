import { z } from "zod"

// * [HELPERS] Utilidades puras de normalización y parseo de formularios

export const visibilityEnum = z.enum(["public_ai", "private"])

export const entryTypeEnum = z.enum([
  "story_star",
  "faq",
  "bio_note",
  "philosophy",
  "milestone",
  "preference",
  "project_context",
])

export const documentTypeEnum = z.enum(["cv", "certificate", "transcript", "notes", "other"])

/**
 * Genera un slug URL-safe en minúsculas a partir de un texto base.
 */
export function buildSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
}

/**
 * Convierte un texto multilínea en un arreglo limpio de líneas sin vacíos.
 */
export function splitLines(raw: FormDataEntryValue | null): string[] {
  if (typeof raw !== "string") {
    return []
  }

  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

/**
 * Convierte un texto separado por comas en un arreglo limpio de etiquetas/items.
 */
export function splitCommaValues(raw: FormDataEntryValue | null): string[] {
  if (typeof raw !== "string") {
    return []
  }

  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
}

/**
 * Normaliza fechas vacías a null para columnas DATE opcionales en PostgreSQL.
 */
export function parseOptionalDate(raw: FormDataEntryValue | null): string | null {
  if (typeof raw !== "string") {
    return null
  }

  const trimmed = raw.trim()
  return trimmed.length > 0 ? trimmed : null
}

// * [SCHEMAS] Esquemas de validación Zod por entidad

export const personalProfileSchema = z.object({
  full_name: z.string().min(2, "El nombre completo es obligatorio"),
  headline: z.string().min(2, "El titular profesional es obligatorio"),
  short_bio: z.string().min(10, "La biografía corta debe tener al menos 10 caracteres"),
  extended_bio: z.string().default(""),
  location: z.string().default(""),
  email: z.string().email("Correo electrónico inválido").or(z.literal("")),
  phone: z.string().default(""),
  availability_status: z.string().default(""),
  values_and_work_style: z.string().default(""),
  career_goals: z.string().default(""),
  languages_json: z.string().default("[]"),
  linkedin: z.string().default(""),
  portfolio: z.string().default(""),
  github: z.string().default(""),
  visibility: visibilityEnum.default("public_ai"),
})

export const workExperienceSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  company: z.string().min(2, "La empresa es obligatoria"),
  client_company: z.string().default(""),
  role: z.string().min(2, "El rol o cargo es obligatorio"),
  employment_type: z.string().default("Tiempo completo"),
  modality: z.string().default("Híbrido"),
  location: z.string().default(""),
  start_date: z.string().min(4, "La fecha de inicio es obligatoria"),
  end_date: z.string().nullable(),
  is_current: z.boolean().default(false),
  summary: z.string().default(""),
  responsibilities: z.array(z.string()).default([]),
  achievements: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  visibility: visibilityEnum.default("public_ai"),
  display_order: z.coerce.number().int().min(0).default(0),
})

export const educationSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  institution: z.string().min(2, "La institución es obligatoria"),
  degree: z.string().min(2, "El título o carrera es obligatorio"),
  field_of_study: z.string().default(""),
  education_level: z.string().default("Pregrado"),
  location: z.string().default(""),
  start_date: z.string().min(4, "La fecha de inicio es obligatoria"),
  end_date: z.string().nullable(),
  is_current: z.boolean().default(false),
  description: z.string().default(""),
  highlights: z.array(z.string()).default([]),
  visibility: visibilityEnum.default("public_ai"),
  display_order: z.coerce.number().int().min(0).default(0),
})

export const certificationSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  name: z.string().min(2, "El nombre de la certificación es obligatorio"),
  issuer: z.string().min(2, "La entidad emisora es obligatoria"),
  issue_date: z.string().nullable(),
  expiration_date: z.string().nullable(),
  credential_id: z.string().default(""),
  credential_url: z.string().default(""),
  skills: z.array(z.string()).default([]),
  description: z.string().default(""),
  visibility: visibilityEnum.default("public_ai"),
  display_order: z.coerce.number().int().min(0).default(0),
})

export const skillInventorySchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  name: z.string().min(1, "El nombre de la habilidad es obligatorio"),
  category: z.string().min(1, "La categoría es obligatoria"),
  proficiency_level: z.string().default("Intermedio"),
  years_of_experience: z.coerce.number().min(0).max(50).nullable(),
  context_notes: z.string().default(""),
  visibility: visibilityEnum.default("public_ai"),
  display_order: z.coerce.number().int().min(0).default(0),
})

export const knowledgeEntrySchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  title: z.string().min(2, "El título es obligatorio"),
  entry_type: entryTypeEnum.default("bio_note"),
  content_markdown: z.string().min(5, "El contenido es obligatorio"),
  tags: z.array(z.string()).default([]),
  visibility: visibilityEnum.default("public_ai"),
  display_order: z.coerce.number().int().min(0).default(0),
})

export const knowledgeDocumentSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  title: z.string().min(2, "El título del documento es obligatorio"),
  doc_type: documentTypeEnum.default("cv"),
  storage_path: z.string().default(""),
  extracted_text: z.string().default(""),
  visibility: visibilityEnum.default("private"),
})
