import type {
  KnowledgeVisibility,
  PersonalKnowledgeBundle,
} from "../entities/knowledge"

export interface ContextSerializerOptions {
  includePrivate?: boolean
}

function shouldInclude(
  visibility: KnowledgeVisibility,
  includePrivate: boolean
): boolean {
  return includePrivate || visibility === "public_ai"
}

/**
 * Filtra el bundle de conocimiento según la audiencia (pública IA vs privada completa).
 */
export function filterKnowledgeBundle(
  bundle: PersonalKnowledgeBundle,
  options: ContextSerializerOptions = {}
): Omit<PersonalKnowledgeBundle, "schemaReady" | "schemaError"> {
  const includePrivate = options.includePrivate ?? false

  return {
    profile:
      bundle.profile && shouldInclude(bundle.profile.visibility, includePrivate)
        ? bundle.profile
        : null,
    experiences: bundle.experiences.filter((item) =>
      shouldInclude(item.visibility, includePrivate)
    ),
    education: bundle.education.filter((item) =>
      shouldInclude(item.visibility, includePrivate)
    ),
    certifications: bundle.certifications.filter((item) =>
      shouldInclude(item.visibility, includePrivate)
    ),
    skills: bundle.skills.filter((item) =>
      shouldInclude(item.visibility, includePrivate)
    ),
    entries: bundle.entries.filter((item) =>
      shouldInclude(item.visibility, includePrivate)
    ),
    documents: bundle.documents.filter((item) =>
      shouldInclude(item.visibility, includePrivate)
    ),
  }
}

/**
 * Serializa la base de conocimiento en un documento Markdown estructurado,
 * pensado para alimentar prompts de sistema o pipelines RAG de un futuro agente de IA.
 */
export function serializeKnowledgeToMarkdown(
  bundle: PersonalKnowledgeBundle,
  options: ContextSerializerOptions = {}
): string {
  const data = filterKnowledgeBundle(bundle, options)
  const sections: string[] = []

  if (data.profile) {
    const p = data.profile
    const langs = p.languages.map((l) => `${l.name} (${l.level})`).join(", ")
    const links = Object.entries(p.social_links)
      .filter(([, value]) => Boolean(value))
      .map(([key, value]) => `- ${key}: ${value}`)
      .join("\n")

    sections.push(
      [
        `# Perfil Personal: ${p.full_name}`,
        `**Titular:** ${p.headline}`,
        p.location ? `**Ubicación:** ${p.location}` : "",
        p.availability_status ? `**Estado actual:** ${p.availability_status}` : "",
        langs ? `**Idiomas:** ${langs}` : "",
        "",
        "## Biografía Corta",
        p.short_bio,
        p.extended_bio ? `\n## Biografía Extendida\n${p.extended_bio}` : "",
        p.values_and_work_style
          ? `\n## Estilo de Trabajo y Valores\n${p.values_and_work_style}`
          : "",
        p.career_goals ? `\n## Metas Profesionales\n${p.career_goals}` : "",
        links ? `\n## Canales y Contacto\n${links}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    )
  }

  if (data.experiences.length > 0) {
    const expBlocks = data.experiences.map((exp) => {
      const clientLabel = exp.client_company ? ` (Cliente: ${exp.client_company})` : ""
      const period = `${exp.start_date} — ${exp.is_current ? "Actualidad" : exp.end_date || "Finalizado"}`
      const resp = exp.responsibilities.map((r) => `- ${r}`).join("\n")
      const ach = exp.achievements.map((a) => `- ${a}`).join("\n")
      const tech = exp.technologies.join(", ")

      return [
        `### ${exp.role} | ${exp.company}${clientLabel}`,
        `_${period} | ${exp.location} | ${exp.modality}_`,
        exp.summary,
        resp ? `\n**Responsabilidades:**\n${resp}` : "",
        ach ? `\n**Logros:**\n${ach}` : "",
        tech ? `\n**Tecnologías:** ${tech}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    })

    sections.push(`# Experiencia Profesional\n\n${expBlocks.join("\n\n")}`)
  }

  if (data.education.length > 0) {
    const eduBlocks = data.education.map((edu) => {
      const period = `${edu.start_date} — ${edu.is_current ? "Actualidad" : edu.end_date || "Finalizado"}`
      const highlights = edu.highlights.map((h) => `- ${h}`).join("\n")

      return [
        `### ${edu.degree} — ${edu.institution}`,
        `_${edu.education_level} | ${period}_`,
        edu.description,
        highlights ? `\n${highlights}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    })

    sections.push(`# Formación Académica\n\n${eduBlocks.join("\n\n")}`)
  }

  if (data.certifications.length > 0) {
    const certLines = data.certifications.map((cert) => {
      const skills = cert.skills.length > 0 ? ` [${cert.skills.join(", ")}]` : ""
      return `- **${cert.name}** — ${cert.issuer}${skills}${cert.description ? `: ${cert.description}` : ""}`
    })

    sections.push(`# Certificaciones\n\n${certLines.join("\n")}`)
  }

  if (data.skills.length > 0) {
    const grouped = data.skills.reduce<Record<string, string[]>>((acc, skill) => {
      const key = skill.category
      if (!acc[key]) {
        acc[key] = []
      }
      const note = skill.context_notes ? ` — ${skill.context_notes}` : ""
      acc[key].push(`- **${skill.name}** (${skill.proficiency_level})${note}`)
      return acc
    }, {})

    const skillBlocks = Object.entries(grouped).map(
      ([category, items]) => `## Categoría: ${category}\n${items.join("\n")}`
    )

    sections.push(`# Inventario de Competencias\n\n${skillBlocks.join("\n\n")}`)
  }

  if (data.entries.length > 0) {
    const entryBlocks = data.entries.map((entry) => {
      const tags = entry.tags.length > 0 ? `\n_Etiquetas: ${entry.tags.join(", ")}_` : ""
      return `## [${entry.entry_type}] ${entry.title}\n${entry.content_markdown}${tags}`
    })

    sections.push(`# Contexto Narrativo, Casos STAR y FAQs\n\n${entryBlocks.join("\n\n")}`)
  }

  if (data.documents.length > 0) {
    const docBlocks = data.documents.map(
      (doc) => `## [${doc.doc_type}] ${doc.title}\n${doc.extracted_text || "(Sin texto extraído)"}`
    )

    sections.push(`# Documentos Fuente\n\n${docBlocks.join("\n\n")}`)
  }

  return sections.join("\n\n---\n\n")
}
