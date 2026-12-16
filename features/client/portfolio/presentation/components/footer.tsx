"use client"

import type React from "react"
import Link from "next/link"

import { useSmoothScroll } from "@/shared-ui/hooks/use-smooth-scroll"
import { ThemeToggle } from "@/features/client/portfolio/presentation/components/theme-toggle"
import LanguageSwitcher from "@/features/client/portfolio/presentation/components/language-switcher"
import { useLanguage } from "@/core/shared/context/language-context"

export default function Footer() {
  const scrollToSection = useSmoothScroll()
  const { t } = useLanguage()

  const navigationItems = [
    { href: "home", label: t("navigation.home") },
    { href: "projects", label: t("navigation.projects") },
    { href: "about", label: t("navigation.about") },
    { href: "services", label: t("navigation.services") },
    { href: "contact", label: t("navigation.contact") },
  ]

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    scrollToSection(sectionId)
  }

  return (
    <footer className="py-12 border-t">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="text-lg font-medium tracking-tight transition-colors hover:text-primary"
            >
              <span className="font-bold">Rodmat95</span>.dev
            </a>
          </div>

          <nav aria-label="Navegación del pie de página" className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-6 md:mb-0">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={`#${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm text-foreground/75 hover:text-primary transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/privacidad"
              className="text-sm text-foreground/75 hover:text-primary transition-colors py-2"
            >
              Privacidad
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <ThemeToggle />
            <div className="text-sm text-foreground/75">
              © {new Date().getFullYear()} {t("footer.rights")}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
