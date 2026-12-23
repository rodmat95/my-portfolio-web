"use client"

import { useEffect, useState } from "react"

export type PreviewTheme = "light" | "dark"

// * Caché en memoria en cliente para evitar repetir peticiones a /api/og-image entre grilla y modal
const ogImageCache = new Map<string, string | null>()

// * Construye la URL del endpoint local de capturas estilo Vercel (1440x900)
export function getProjectPreviewUrl(liveUrl?: string | null, theme: PreviewTheme = "light"): string | null {
  if (!liveUrl || liveUrl.trim() === "") {
    return null
  }

  return `/api/project-preview?url=${encodeURIComponent(liveUrl.trim())}&theme=${theme}`
}

// * Resuelve la imagen de respaldo Open Graph (/api/og-image) bajo demanda con caché en cliente
export function useProjectOgFallback(
  liveUrl?: string | null,
  enabled: boolean = true,
  dbImage?: string | null
): { fallbackUrl: string | null; isCheckingFallback: boolean } {
  const cleanDbImage =
    dbImage && dbImage.trim() !== "" && !dbImage.includes("placeholder") ? dbImage.trim() : null

  const normalizedLiveUrl = liveUrl?.trim() || null
  const [ogImage, setOgImage] = useState<string | null>(() => {
    if (!normalizedLiveUrl) return null
    return ogImageCache.get(normalizedLiveUrl) ?? null
  })
  const [isCheckingFallback, setIsCheckingFallback] = useState<boolean>(false)

  useEffect(() => {
    if (!enabled || !normalizedLiveUrl) {
      setIsCheckingFallback(false)
      return
    }

    if (ogImageCache.has(normalizedLiveUrl)) {
      setOgImage(ogImageCache.get(normalizedLiveUrl) ?? null)
      setIsCheckingFallback(false)
      return
    }

    let active = true
    setIsCheckingFallback(true)

    fetch(`/api/og-image?url=${encodeURIComponent(normalizedLiveUrl)}`)
      .then((res) => (res.ok ? res.json() : { ogImage: null }))
      .then((data: { ogImage?: string | null }) => {
        const resolved = data?.ogImage || null
        ogImageCache.set(normalizedLiveUrl, resolved)
        if (active) {
          setOgImage(resolved)
          setIsCheckingFallback(false)
        }
      })
      .catch(() => {
        // * Silencioso: si falla el respaldo og:image se intenta imagen de BD o estado vacío
        ogImageCache.set(normalizedLiveUrl, null)
        if (active) {
          setOgImage(null)
          setIsCheckingFallback(false)
        }
      })

    return () => {
      active = false
    }
  }, [enabled, normalizedLiveUrl])

  return {
    fallbackUrl: ogImage || cleanDbImage,
    isCheckingFallback,
  }
}

// * Compatibilidad retroactiva: devuelve la captura principal o el respaldo og:image
export function useProjectImage(image?: string | null, liveUrl?: string | null, theme: PreviewTheme = "light"): string | null {
  const previewUrl = getProjectPreviewUrl(liveUrl, theme)
  const { fallbackUrl } = useProjectOgFallback(liveUrl, !previewUrl, image)

  return previewUrl || fallbackUrl
}
