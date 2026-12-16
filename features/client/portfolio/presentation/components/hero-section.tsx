"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { track } from "@vercel/analytics"
import { useSmoothScroll } from "@/shared-ui/hooks/use-smooth-scroll"
import { ArrowDown } from "lucide-react"
import { useLanguage } from "@/core/shared/context/language-context"

export default function HeroSection() {
  const scrollToSection = useSmoothScroll()
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const handleScrollClick = () => {
    scrollToSection("projects")
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="editorial-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-editorial-xl mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t("hero.title")} <span className="text-primary">{t("hero.titleHighlight")}</span>
          </motion.h1>

          <motion.p
            className="text-editorial-md mb-12 text-foreground/80"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={handleScrollClick}
              className="inline-flex items-center justify-center h-12 px-8 py-3 rounded-md text-base font-medium transition-all bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              {t("hero.cta")}
            </button>

            <a
              href={`https://wa.me/51982199257?text=${encodeURIComponent(t("hero.whatsAppMessage"))}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "hero" })}
              className="inline-flex items-center justify-center h-12 px-8 py-3 rounded-md text-base font-medium transition-all border border-green-600/50 bg-green-600/10 text-green-700 dark:text-green-400 hover:bg-green-600/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-2" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {t("hero.contactMe")}
            </a>
          </motion.div>
        </div>
      </div>

      {/* * [UI] Scroll indicator accesible */}
      <motion.button
        type="button"
        aria-label="Desplazarse a la sección de proyectos"
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 cursor-pointer p-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        onClick={handleScrollClick}
      >
        <ArrowDown className="w-6 h-6 text-foreground/75 animate-scroll-down" aria-hidden="true" />
      </motion.button>

      {/* * [UI] Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background/95" />
      </div>
    </section>
  )
}
