"use client"

import { useEffect } from "react"
import NavbarV2 from "@/features/client/portfolio/presentation/components/v2/navbar-v2"
import HeroV2 from "@/features/client/portfolio/presentation/components/v2/hero-v2"
import ProjectsV2 from "@/features/client/portfolio/presentation/components/v2/projects-v2"
import AboutV2 from "@/features/client/portfolio/presentation/components/v2/about-v2"
import ServicesV2 from "@/features/client/portfolio/presentation/components/v2/services-v2"
import ContactV2 from "@/features/client/portfolio/presentation/components/v2/contact-v2"
import FooterV2 from "@/features/client/portfolio/presentation/components/v2/footer-v2"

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
