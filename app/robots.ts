import { MetadataRoute } from "next"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rodmat95.vercel.app"

// * Permite rastreo público (incluyendo bots de IA) y excluye rutas privadas
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/login", "/reset-password", "/auth"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
