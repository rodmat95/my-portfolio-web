"use client"

import Link from "next/link"
import { Github, Linkedin } from "lucide-react"
import { useLanguage } from "@/core/shared/context/language-context"

// * Pie de página minimalista V2 con enlaces legales y redes
export default function FooterV2() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Rodrigo Chavarry (Rodmat95). {t("footer.rights")}
        </p>

        <div className="flex items-center gap-5">
          <Link
            href="/privacidad"
            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {t("footer.privacy")}
          </Link>
          <a
            href="https://github.com/rodmat95"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/rodrigochavarry"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
