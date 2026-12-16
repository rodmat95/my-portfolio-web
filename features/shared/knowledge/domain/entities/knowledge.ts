// * [ENTITIES] Definición de entidades de dominio para la Base de Conocimiento Personal

export type KnowledgeVisibility = "public_ai" | "private"

export type KnowledgeEntryType =
  | "story_star"
  | "faq"
  | "bio_note"
  | "philosophy"
  | "milestone"
  | "preference"
  | "project_context"

export type KnowledgeDocumentType = "cv" | "certificate" | "transcript" | "notes" | "other"

export interface SpokenLanguage {
  name: string
  level: string
}

export interface SocialLinks {
  linkedin?: string
  portfolio?: string
  github?: string
  email?: string
  phone?: string
}

export interface PersonalProfile {
  id: string
  profile_key: string
  full_name: string
  headline: string
  short_bio: string
  extended_bio: string
  location: string
  email: string
  phone: string
  availability_status: string
  values_and_work_style: string
  career_goals: string
  languages: SpokenLanguage[]
  social_links: SocialLinks
  visibility: KnowledgeVisibility
  created_at: string
  updated_at: string
}

export interface WorkExperience {
  id: string
  slug: string
  company: string
  client_company: string
  role: string
  employment_type: string
  modality: string
  location: string
  start_date: string
  end_date: string | null
  is_current: boolean
  summary: string
  responsibilities: string[]
  achievements: string[]
  technologies: string[]
  visibility: KnowledgeVisibility
  display_order: number
  created_at: string
  updated_at: string
}

export interface EducationRecord {
  id: string
  slug: string
  institution: string
  degree: string
  field_of_study: string
  education_level: string
  location: string
  start_date: string
  end_date: string | null
  is_current: boolean
  description: string
  highlights: string[]
  visibility: KnowledgeVisibility
  display_order: number
  created_at: string
  updated_at: string
}

export interface CertificationRecord {
  id: string
  slug: string
  name: string
  issuer: string
  issue_date: string | null
  expiration_date: string | null
  credential_id: string
  credential_url: string
  skills: string[]
  description: string
  visibility: KnowledgeVisibility
  display_order: number
  created_at: string
  updated_at: string
}

export interface SkillInventoryItem {
  id: string
  slug: string
  name: string
  category: string
  proficiency_level: string
  years_of_experience: number | null
  context_notes: string
  visibility: KnowledgeVisibility
  display_order: number
  created_at: string
  updated_at: string
}

export interface KnowledgeEntry {
  id: string
  slug: string
  title: string
  entry_type: KnowledgeEntryType
  content_markdown: string
  tags: string[]
  visibility: KnowledgeVisibility
  display_order: number
  created_at: string
  updated_at: string
}

export interface KnowledgeDocument {
  id: string
  slug: string
  title: string
  doc_type: KnowledgeDocumentType
  storage_path: string
  extracted_text: string
  visibility: KnowledgeVisibility
  created_at: string
  updated_at: string
}

export interface PersonalKnowledgeBundle {
  profile: PersonalProfile | null
  experiences: WorkExperience[]
  education: EducationRecord[]
  certifications: CertificationRecord[]
  skills: SkillInventoryItem[]
  entries: KnowledgeEntry[]
  documents: KnowledgeDocument[]
  schemaReady: boolean
  schemaError?: string
}
