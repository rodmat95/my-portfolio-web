"use client"

import { useEffect } from "react"
import NavbarV2 from "@/features/client/portfolio/presentation/components/navbar"
import HeroV2 from "@/features/client/portfolio/presentation/components/hero"
import ProjectsV2 from "@/features/client/portfolio/presentation/components/projects"
import AboutV2 from "@/features/client/portfolio/presentation/components/about"
import ServicesV2 from "@/features/client/portfolio/presentation/components/services"
import ContactV2 from "@/features/client/portfolio/presentation/components/contact"
import FooterV2 from "@/features/client/portfolio/presentation/components/footer"

// * Página principal del portafolio con el rediseño V2 (Editorial Tech & Bento Grid)
export default function Home() {
  useEffect(() => {
    if (typeof window === "undefined") return
    const hash = window.location.hash
    if (hash) {
      const id = hash.replace("#", "")
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          const yOffset = -88
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
          window.scrollTo({ top: y, behavior: "smooth" })
        }, 100)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavbarV2 />

      <main>
        <HeroV2 />
        <ProjectsV2 />
        <AboutV2 />
        <ServicesV2 />
        <ContactV2 />
      </main>

      <FooterV2 />
    </div>
  )
}
