"use client"

import { useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ExternalLink, Github } from "lucide-react"
import { Badge } from "@/shared-ui/components/ui/badge"
import { useLanguage } from "@/core/shared/context/language-context"
import type { Project } from "@/core/shared/lib/projects"
import ProjectPreviewCanvas from "@/features/client/portfolio/presentation/components/project-preview-canvas"

interface ProjectDetailModalProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { t } = useLanguage()
  const modalRef = useRef<HTMLDivElement>(null)

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    window.addEventListener("mousedown", handleClickOutside)
    return () => window.removeEventListener("mousedown", handleClickOutside)
  }, [onClose])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      const originalBodyStyle = window.getComputedStyle(document.body).overflow
      const originalHtmlStyle = window.getComputedStyle(document.documentElement).overflow

      document.body.style.overflow = "hidden"
      document.documentElement.style.overflow = "hidden"

      return () => {
        document.body.style.overflow = originalBodyStyle
        document.documentElement.style.overflow = originalHtmlStyle
      }
    }
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] overflow-y-auto bg-background/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="min-h-full flex items-center justify-center p-4 py-12 pointer-events-none">
            <motion.div
              ref={modalRef}
              className="bg-background border rounded-lg shadow-xl w-full max-w-4xl overflow-hidden pointer-events-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Header with preview canvas */}
              <div className="relative aspect-[16/10] max-h-96 w-full">
                <ProjectPreviewCanvas
                  title={project.title}
                  liveUrl={project.live_url}
                  fallbackImage={project.image}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors z-20"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">{project.title}</h2>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <Badge key={index} variant="outline" className="bg-secondary text-secondary-foreground">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-foreground/90 text-lg leading-relaxed mb-6">{project.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">{t("projects.goal")}</h3>
                    <p className="text-foreground/80">{project.goal}</p>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center h-10 px-6 py-2 rounded-md text-sm font-medium transition-all bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {t("projects.viewLive")}
                    </a>

                    <a
                      href={project.repo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center h-10 px-6 py-2 rounded-md text-sm font-medium transition-all bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      {t("projects.viewCode")}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}