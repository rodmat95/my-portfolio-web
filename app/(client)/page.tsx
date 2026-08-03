"use client"

import StickyNav from "@/features/client/portfolio/presentation/components/sticky-nav"
import HeroSection from "@/features/client/portfolio/presentation/components/hero-section"
import ProjectsSection from "@/features/client/portfolio/presentation/components/projects-section"
import AboutSection from "@/features/client/portfolio/presentation/components/about-section"
import ServicesSection from "@/features/client/portfolio/presentation/components/services-section"
import ContactSection from "@/features/client/portfolio/presentation/components/contact-section"
import Footer from "@/features/client/portfolio/presentation/components/footer"
import { useEffect } from "react"
import { useLanguage } from "@/core/shared/context/language-context"

export default function Home() {
  const { t } = useLanguage()

  // * [LOGIC] Smooth scrolling setup
  useEffect(() => {
    if (typeof window === "undefined") return // ? [INFO] Prevent SSR errors
    // * [LOGIC] Handle initial hash in URL
    const hash = window.location.hash
    if (hash) {
      const id = hash.replace("#", "")
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          const yOffset = -80 // ? [CONFIG] Header height offset
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
          window.scrollTo({ top: y, behavior: "smooth" })
        }, 100)
      }
    }
  }, [])

  return (
    <div className="relative">
      <StickyNav />

      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
