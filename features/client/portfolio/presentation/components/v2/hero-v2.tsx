"use client"

import { ArrowUpRight, Code2, Layers, Sparkles, Terminal } from "lucide-react"
import { useLanguage } from "@/core/shared/context/language-context"

// * Hero editorial asimétrico V2 con un único H1, CTAs claros y tarjeta Bento de stack
export default function HeroV2() {
  const { t } = useLanguage()

  const highlights = [
    { icon: Code2, label: "Next.js & React", detail: "App Router, RSC, TypeScript" },
    { icon: Layers, label: "Full Stack", detail: "Supabase, PostgreSQL, APIs" },
    { icon: Terminal, label: "Performance & SEO", detail: "Core Web Vitals & Security" },
  ]

  return (
    <section id="hero" className="mx-auto max-w-6xl px-4 pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/50 px-3.5 py-1.5 text-xs font-medium text-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{t("hero.availableForWork")}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {t("hero.title")}{" "}
            <span className="text-primary">{t("hero.titleHighlight")}</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <span>{t("hero.viewWork")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-xl border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              {t("hero.contactMe")}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {t("navigation.skills")}
                </p>
                <p className="text-lg font-semibold text-foreground">Full Stack Moderno</p>
              </div>
              <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                2026
              </span>
            </div>

            <div className="space-y-3">
              {highlights.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-2xl border border-border/50 bg-background/60 p-3.5"
                  >
                    <div className="rounded-xl bg-primary/10 p-2 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
