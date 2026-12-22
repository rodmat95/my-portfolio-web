"use client"

import { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import { ExternalLink, Github, Search } from "lucide-react"
import { useLanguage } from "@/core/shared/context/language-context"
import { getAllProjects, projectCategories, type Project } from "@/core/shared/lib/projects"
import { useProjectImage } from "@/features/client/portfolio/presentation/hooks/use-project-image"

function ProjectCardImage({ project }: { project: Project }) {
  const imageSrc = useProjectImage(project.image, project.live_url)

  if (!imageSrc) {
    return (
      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
        Sin vista previa
      </div>
    )
  }

  return (
    <Image
      src={imageSrc}
      alt={project.title}
      fill
      unoptimized={!project.image}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className="object-cover transition-transform duration-300 group-hover:scale-105"
    />
  )
}
import ProjectDetailModal from "@/features/client/portfolio/presentation/components/project-detail-modal"

// * Galería de proyectos V2 conectada a Supabase con filtro por categoría y búsqueda
export default function ProjectsV2() {
  const { t } = useLanguage()

  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    let active = true
    getAllProjects()
      .then((data) => {
        if (active) setProjects(data)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCat = activeCategory === "all" || p.category === activeCategory
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((tech) => tech.toLowerCase().includes(q))
      return matchesCat && matchesSearch
    })
  }, [projects, activeCategory, searchQuery])

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 md:py-24 border-t border-border/60">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            {t("navigation.projects")}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("projects.title")}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl">
            {t("projects.description")}
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("projects.searchPlaceholder")}
            aria-label={t("projects.searchPlaceholder")}
            className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {projectCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            {t(`projects.filters.${cat}`)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 animate-pulse rounded-2xl border border-border/60 bg-muted/40" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="text-sm text-muted-foreground">
            {t("projects.noResults")}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all hover:border-primary/40 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative aspect-video w-full overflow-hidden bg-muted text-left"
              >
                <ProjectCardImage project={project} />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left text-lg font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {project.title}
                  </button>
                  <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t("projects.viewLive")}</span>
                      </a>
                    )}
                    {project.repo_url && (
                      <a
                        href={project.repo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t("projects.viewCode")}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  )
}
