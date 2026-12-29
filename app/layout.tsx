import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/features/client/portfolio/presentation/components/theme-provider"
import { LanguageProvider } from "@/core/shared/context/language-context"
import esTranslations from "@/core/shared/i18n/es.json"
import enTranslations from "@/core/shared/i18n/en.json"
import { Toaster } from "@/shared-ui/components/ui/sileo"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rodmat95.vercel.app"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const heading = Inter({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const mono = Inter({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

// * [CONFIG] Configuración SEO y metadatos globales (55 chars título / 146 chars descripción)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rodrigo Chavarry | Desarrollador Web Full Stack",
    template: "%s | Rodrigo Chavarry",
  },
  description:
    "Portafolio profesional de Rodrigo Chavarry. Desarrollo aplicaciones web modernas, rápidas y escalables, enfocadas en arquitectura limpia, rendimiento y experiencia de usuario.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Desarrollador Web",
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Arquitectura Web",
    "TypeScript",
    "Portafolio Web",
    "Rodrigo Chavarry",
    "Rodmat95",
  ],
  authors: [{ name: "Rodrigo Chavarry", url: SITE_URL }],
  creator: "Rodrigo Chavarry",
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    title: "Rodrigo Chavarry | Desarrollador Web Full Stack",
    description:
      "Portafolio profesional de Rodrigo Chavarry. Aplicaciones web modernas, rápidas y escalables, adaptando la arquitectura y tecnologías a cada proyecto.",
    siteName: "Rodrigo Chavarry | Rodmat95",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rodrigo Chavarry | Desarrollador Web Full Stack",
    description:
      "Portafolio profesional de Rodrigo Chavarry. Aplicaciones web modernas, rápidas y escalables, enfocadas en rendimiento y experiencia de usuario.",
    creator: "@rodmat95",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/shared/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
}

// * [LAYOUT] Root Layout Component
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Rodrigo Chavarry",
        alternateName: "Rodmat95",
        url: SITE_URL,
        jobTitle: "Desarrollador Web Full Stack",
        email: "mailto:rodmat0905@gmail.com",
        image: `${SITE_URL}/client/images/profile-illustration.webp`,
        sameAs: [
          "https://github.com/rodmat95",
          "https://linkedin.com/in/rodrigochavarry",
        ],
        description:
          "Desarrollador Web Full Stack especializado en diseñar y construir aplicaciones web modernas, responsivas y de alto rendimiento, adaptando la arquitectura y tecnologías a cada proyecto.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Rodrigo Chavarry | Portafolio Profesional",
        inLanguage: "es-PE",
        author: { "@id": `${SITE_URL}/#person` },
      },
    ],
  }

  return (
    <html lang="es" suppressHydrationWarning className={`${inter.variable} ${heading.variable} ${mono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LanguageProvider translations={{ es: esTranslations, en: enTranslations }}>{children}</LanguageProvider>
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
