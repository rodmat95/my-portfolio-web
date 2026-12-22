"use client"

import { Briefcase, Code, Cpu, Database } from "lucide-react"
import { useLanguage } from "@/core/shared/context/language-context"

// * Sección Sobre Mí V2 basada en capacidades de ingeniería (sin encasillamiento en herramientas)
export default function AboutV2() {
  const { t, language } = useLanguage()
  const isEs = language === "es"

  const capabilities = isEs
    ? [
        {
          icon: Code,
          title: "Frontend: enfoque y diseño",
          description:
            "Construcción de interfaces responsivas, sistemas de diseño consistentes, accesibilidad (WCAG) y optimización de rendimiento percibido.",
          items: [
            "Arquitectura modular de componentes",
            "Diseño responsive y adaptable",
            "Accesibilidad y semántica HTML",
            "Optimización de Core Web Vitals",
          ],
        },
        {
          icon: Database,
          title: "Backend y base de datos",
          description:
            "Modelado relacional, control de acceso en servidor, validación estricta de entradas y protección de datos en producción.",
          items: [
            "Autenticación y autorización en servidor",
            "Validación y saneamiento de payloads",
            "Modelado de datos e integridad",
            "Manejo de errores y rate limiting",
          ],
        },
        {
          icon: Cpu,
          title: "Habilidades técnicas",
          description:
            "Competencias transversales orientadas a la estabilidad, mantenibilidad y entrega continua de productos web.",
          items: [
            "Diseño de APIs y contratos claros",
            "SEO técnico e indexabilidad",
            "Depuración y diagnóstico",
            "Documentación técnica",
            "Integración de servicios",
            "Despliegue y control de calidad",
          ],
        },
      ]
    : [
        {
          icon: Code,
          title: "Frontend: focus & design",
          description:
            "Responsive interfaces, consistent design systems, accessibility (WCAG), and perceived performance optimization.",
          items: [
            "Modular component architecture",
            "Responsive & adaptive layout",
            "Accessibility & semantic HTML",
            "Core Web Vitals optimization",
          ],
        },
        {
          icon: Database,
          title: "Backend & database",
          description:
            "Relational modeling, server-side access control, strict input validation, and production data protection.",
          items: [
            "Server-side auth & authorization",
            "Payload validation & sanitization",
            "Data modeling & integrity",
            "Error handling & rate limiting",
          ],
        },
        {
          icon: Cpu,
          title: "Technical skills",
          description:
            "Transferable engineering competencies focused on stability, maintainability, and continuous delivery.",
          items: [
            "API design & clear contracts",
            "Technical SEO & indexability",
            "Debugging & diagnostics",
            "Technical documentation",
            "Service integration",
            "Deployment & quality assurance",
          ],
        },
      ]

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 md:py-24 border-t border-border/60">
      <div className="space-y-2 mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {t("about.eyebrow")}
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("about.title")}
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-3xl border border-border/70 bg-card p-6 md:p-8 lg:col-span-8 flex flex-col justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Rodrigo Chavarry</h3>
              <p className="text-xs text-muted-foreground">Full Stack Web Developer</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("about.paragraph1")}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("about.paragraph2")}
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
          <div className="rounded-2xl border border-border/70 bg-card p-4 flex flex-col justify-center lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs font-medium text-muted-foreground">{t("about.stats.experience")}</p>
            <p className="text-2xl font-bold tracking-tight text-primary">3+</p>
          </div>
          <div className="rounded-2xl border border-border/70 bg-card p-4 flex flex-col justify-center lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs font-medium text-muted-foreground">{t("about.stats.projects")}</p>
            <p className="text-2xl font-bold tracking-tight text-primary">15+</p>
          </div>
          <div className="rounded-2xl border border-border/70 bg-card p-4 flex flex-col justify-center lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs font-medium text-muted-foreground">{t("about.stats.clients")}</p>
            <p className="text-2xl font-bold tracking-tight text-primary">100%</p>
          </div>
        </div>

        {capabilities.map((group) => {
          const Icon = group.icon
          return (
            <div
              key={group.title}
              className="rounded-3xl border border-border/70 bg-card p-6 lg:col-span-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
