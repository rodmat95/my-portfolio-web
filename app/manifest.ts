import type { MetadataRoute } from "next"

// * Web App Manifest para iconos de aplicación y accesos directos móviles
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rodrigo Chavarry | Portafolio Profesional",
    short_name: "Rodmat95",
    description:
      "Portafolio profesional de Rodrigo Chavarry, Desarrollador Web Full Stack especializado en React, Next.js y TypeScript.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f172a",
    lang: "es-PE",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
