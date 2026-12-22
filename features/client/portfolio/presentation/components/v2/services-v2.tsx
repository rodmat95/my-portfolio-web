"use client"

import { useLanguage } from "@/core/shared/context/language-context"

// * Sección de servicios V2 con numeración editorial
export default function ServicesV2() {
  const { t } = useLanguage()

  const services = [
    {
      num: "01",
      title: t("services.landingPages.title"),
      desc: t("services.landingPages.description"),
    },
    {
      num: "02",
      title: t("services.webSpeed.title"),
      desc: t("services.webSpeed.description"),
    },
    {
      num: "03",
      title: t("services.responsive.title"),
      desc: t("services.responsive.description"),
    },
    {
      num: "04",
      title: t("services.consulting.title"),
      desc: t("services.consulting.description"),
    },
  ]

  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 md:py-24 border-t border-border/60">
      <div className="space-y-2 mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {t("navigation.services")}
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("services.title")}
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          {t("services.description")}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.num}
            className="rounded-3xl border border-border/70 bg-card p-6 md:p-7 space-y-4 transition-colors hover:border-primary/40"
          >
            <span className="text-xs font-bold tracking-widest text-primary">{service.num}</span>
            <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
