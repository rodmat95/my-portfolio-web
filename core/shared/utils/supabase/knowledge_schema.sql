-- * [SCHEMA] Base de Conocimiento Personal y Profesional de Rodrigo Chavarry
-- * Diseñado para almacenar identidad, historial laboral, estudios, certificaciones,
-- * habilidades, relatos STAR y documentos fuente para consumo futuro por un agente de IA.
-- ! Advertencia: Ejecutar este script en el SQL Editor de Supabase antes de usar /admin/knowledge.

-- 1. Función reutilizable para actualizar automáticamente updated_at
CREATE OR REPLACE FUNCTION public.set_knowledge_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. Tabla: personal_profile (Ficha maestra / singleton)
CREATE TABLE IF NOT EXISTS public.personal_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_key TEXT NOT NULL UNIQUE DEFAULT 'primary',
  full_name TEXT NOT NULL,
  headline TEXT NOT NULL,
  short_bio TEXT NOT NULL,
  extended_bio TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  availability_status TEXT NOT NULL DEFAULT '',
  values_and_work_style TEXT NOT NULL DEFAULT '',
  career_goals TEXT NOT NULL DEFAULT '',
  languages JSONB NOT NULL DEFAULT '[]'::jsonb,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  visibility TEXT NOT NULL DEFAULT 'public_ai' CHECK (visibility IN ('public_ai', 'private')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabla: work_experiences (Historial laboral)
CREATE TABLE IF NOT EXISTS public.work_experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  company TEXT NOT NULL,
  client_company TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL,
  employment_type TEXT NOT NULL DEFAULT 'Tiempo completo',
  modality TEXT NOT NULL DEFAULT 'Híbrido',
  location TEXT NOT NULL DEFAULT '',
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  summary TEXT NOT NULL DEFAULT '',
  responsibilities TEXT[] NOT NULL DEFAULT '{}',
  achievements TEXT[] NOT NULL DEFAULT '{}',
  technologies TEXT[] NOT NULL DEFAULT '{}',
  visibility TEXT NOT NULL DEFAULT 'public_ai' CHECK (visibility IN ('public_ai', 'private')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Tabla: education (Formación académica)
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  institution TEXT NOT NULL,
  degree TEXT NOT NULL,
  field_of_study TEXT NOT NULL DEFAULT '',
  education_level TEXT NOT NULL DEFAULT 'Pregrado',
  location TEXT NOT NULL DEFAULT '',
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT NOT NULL DEFAULT '',
  highlights TEXT[] NOT NULL DEFAULT '{}',
  visibility TEXT NOT NULL DEFAULT 'public_ai' CHECK (visibility IN ('public_ai', 'private')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Tabla: certifications (Certificaciones y cursos)
CREATE TABLE IF NOT EXISTS public.certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issue_date DATE,
  expiration_date DATE,
  credential_id TEXT NOT NULL DEFAULT '',
  credential_url TEXT NOT NULL DEFAULT '',
  skills TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL DEFAULT '',
  visibility TEXT NOT NULL DEFAULT 'public_ai' CHECK (visibility IN ('public_ai', 'private')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Tabla: skills_inventory (Inventario granular de competencias técnicas y blandas)
CREATE TABLE IF NOT EXISTS public.skills_inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  proficiency_level TEXT NOT NULL DEFAULT 'Intermedio',
  years_of_experience NUMERIC(4, 1),
  context_notes TEXT NOT NULL DEFAULT '',
  visibility TEXT NOT NULL DEFAULT 'public_ai' CHECK (visibility IN ('public_ai', 'private')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Tabla: knowledge_entries (Historias STAR, FAQs, notas biográficas y contexto narrativo IA)
CREATE TABLE IF NOT EXISTS public.knowledge_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  entry_type TEXT NOT NULL DEFAULT 'bio_note' CHECK (
    entry_type IN ('story_star', 'faq', 'bio_note', 'philosophy', 'milestone', 'preference', 'project_context')
  ),
  content_markdown TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  visibility TEXT NOT NULL DEFAULT 'public_ai' CHECK (visibility IN ('public_ai', 'private')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Tabla: knowledge_documents (Respaldo de CVs, constancias y texto extraído para futuro RAG)
CREATE TABLE IF NOT EXISTS public.knowledge_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  doc_type TEXT NOT NULL DEFAULT 'cv' CHECK (doc_type IN ('cv', 'certificate', 'transcript', 'notes', 'other')),
  storage_path TEXT NOT NULL DEFAULT '',
  extracted_text TEXT NOT NULL DEFAULT '',
  visibility TEXT NOT NULL DEFAULT 'private' CHECK (visibility IN ('public_ai', 'private')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Triggers de actualización automática de updated_at
DROP TRIGGER IF EXISTS trg_personal_profile_updated_at ON public.personal_profile;
CREATE TRIGGER trg_personal_profile_updated_at
  BEFORE UPDATE ON public.personal_profile
  FOR EACH ROW EXECUTE FUNCTION public.set_knowledge_updated_at();

DROP TRIGGER IF EXISTS trg_work_experiences_updated_at ON public.work_experiences;
CREATE TRIGGER trg_work_experiences_updated_at
  BEFORE UPDATE ON public.work_experiences
  FOR EACH ROW EXECUTE FUNCTION public.set_knowledge_updated_at();

DROP TRIGGER IF EXISTS trg_education_updated_at ON public.education;
CREATE TRIGGER trg_education_updated_at
  BEFORE UPDATE ON public.education
  FOR EACH ROW EXECUTE FUNCTION public.set_knowledge_updated_at();

DROP TRIGGER IF EXISTS trg_certifications_updated_at ON public.certifications;
CREATE TRIGGER trg_certifications_updated_at
  BEFORE UPDATE ON public.certifications
  FOR EACH ROW EXECUTE FUNCTION public.set_knowledge_updated_at();

DROP TRIGGER IF EXISTS trg_skills_inventory_updated_at ON public.skills_inventory;
CREATE TRIGGER trg_skills_inventory_updated_at
  BEFORE UPDATE ON public.skills_inventory
  FOR EACH ROW EXECUTE FUNCTION public.set_knowledge_updated_at();

DROP TRIGGER IF EXISTS trg_knowledge_entries_updated_at ON public.knowledge_entries;
CREATE TRIGGER trg_knowledge_entries_updated_at
  BEFORE UPDATE ON public.knowledge_entries
  FOR EACH ROW EXECUTE FUNCTION public.set_knowledge_updated_at();

DROP TRIGGER IF EXISTS trg_knowledge_documents_updated_at ON public.knowledge_documents;
CREATE TRIGGER trg_knowledge_documents_updated_at
  BEFORE UPDATE ON public.knowledge_documents
  FOR EACH ROW EXECUTE FUNCTION public.set_knowledge_updated_at();

-- 10. Índices recomendados para ordenamiento y filtrado futuro
CREATE INDEX IF NOT EXISTS idx_work_experiences_order ON public.work_experiences (display_order, start_date DESC);
CREATE INDEX IF NOT EXISTS idx_education_order ON public.education (display_order, start_date DESC);
CREATE INDEX IF NOT EXISTS idx_certifications_order ON public.certifications (display_order, issue_date DESC);
CREATE INDEX IF NOT EXISTS idx_skills_inventory_category ON public.skills_inventory (category, display_order);
CREATE INDEX IF NOT EXISTS idx_knowledge_entries_type ON public.knowledge_entries (entry_type, visibility);

-- 11. Seguridad RLS (Row Level Security)
-- ! Advertencia: En esta fase no se expone lectura pública (anon). Solo el Admin autenticado tiene acceso.
ALTER TABLE public.personal_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_documents ENABLE ROW LEVEL SECURITY;

-- ? Consulta: Si deseas restringir aún más por correo específico, reemplaza USING (true) por:
-- ? USING (auth.jwt() ->> 'email' = 'rodmat0905@gmail.com')

DROP POLICY IF EXISTS "Admins manage personal_profile" ON public.personal_profile;
CREATE POLICY "Admins manage personal_profile"
  ON public.personal_profile FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins manage work_experiences" ON public.work_experiences;
CREATE POLICY "Admins manage work_experiences"
  ON public.work_experiences FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins manage education" ON public.education;
CREATE POLICY "Admins manage education"
  ON public.education FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins manage certifications" ON public.certifications;
CREATE POLICY "Admins manage certifications"
  ON public.certifications FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins manage skills_inventory" ON public.skills_inventory;
CREATE POLICY "Admins manage skills_inventory"
  ON public.skills_inventory FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins manage knowledge_entries" ON public.knowledge_entries;
CREATE POLICY "Admins manage knowledge_entries"
  ON public.knowledge_entries FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins manage knowledge_documents" ON public.knowledge_documents;
CREATE POLICY "Admins manage knowledge_documents"
  ON public.knowledge_documents FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 12. Bucket privado de Supabase Storage para documentos de respaldo (CVs, certificados, etc.)
INSERT INTO storage.buckets (id, name, public)
VALUES ('personal-knowledge', 'personal-knowledge', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Admins read personal-knowledge objects" ON storage.objects;
CREATE POLICY "Admins read personal-knowledge objects"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'personal-knowledge');

DROP POLICY IF EXISTS "Admins upload personal-knowledge objects" ON storage.objects;
CREATE POLICY "Admins upload personal-knowledge objects"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'personal-knowledge');

DROP POLICY IF EXISTS "Admins update personal-knowledge objects" ON storage.objects;
CREATE POLICY "Admins update personal-knowledge objects"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'personal-knowledge');

DROP POLICY IF EXISTS "Admins delete personal-knowledge objects" ON storage.objects;
CREATE POLICY "Admins delete personal-knowledge objects"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'personal-knowledge');
