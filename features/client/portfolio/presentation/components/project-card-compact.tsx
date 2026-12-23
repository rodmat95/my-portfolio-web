"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/shared-ui/components/ui/badge"
import type { Project } from "@/core/shared/lib/projects"
import ProjectPreviewCanvas from "@/features/client/portfolio/presentation/components/project-preview-canvas"

interface ProjectCardCompactProps {
  project: Project
  index: number
  onClick: (project: Project) => void
}

export default function ProjectCardCompact({ project, index, onClick }: ProjectCardCompactProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={() => onClick(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[16/10] rounded-lg overflow-hidden border shadow-md transition-all duration-300 group-hover:shadow-lg">
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm z-20 flex items-center justify-center transition-all duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="bg-primary rounded-full p-3 transform transition-transform duration-300 group-hover:scale-110">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
        </div>

        {/* Preview Canvas */}
        <ProjectPreviewCanvas
          title={project.title}
          liveUrl={project.live_url}
          fallbackImage={project.image}
          className="transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent z-[15]" />

        {/* Tech badges */}
        <div className="absolute top-3 left-3 right-3 z-[16] flex flex-wrap gap-1">
          {project.technologies.slice(0, 2).map((tech, i) => (
            <Badge key={i} variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs">
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 2 && (
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs">
              +{project.technologies.length - 2}
            </Badge>
          )}
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-medium text-lg mb-1 transition-colors group-hover:text-primary">{project.title}</h3>
        <p className="text-foreground/70 text-sm line-clamp-2">{project.description}</p>
      </div>
    </motion.div>
  )
}
