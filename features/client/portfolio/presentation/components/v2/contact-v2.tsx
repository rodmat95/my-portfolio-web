"use client"

import { Mail, MapPin } from "lucide-react"
import { useLanguage } from "@/core/shared/context/language-context"
import ContactForm from "@/features/client/portfolio/presentation/components/contact-form"

// * Sección de contacto V2 reutilizando el formulario seguro existente (Zod + anti-spam + rate limit)
export default function ContactV2() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 md:py-24 border-t border-border/60">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {t("navigation.contact")}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t("contact.title")}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("contact.description")} {t("contact.alternativeMessage")}
          </p>

          <div className="space-y-3 pt-2">
            <a
              href="mailto:rodmat0905@gmail.com"
              className="flex items-center gap-3 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>rodmat0905@gmail.com</span>
            </a>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Lima, Perú</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border/70 bg-card p-6 md:p-8 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
