"use client"

import { useEffect, useState } from "react"

// * Resuelve la imagen principal del proyecto o recurre a og:image de su URL en vivo
export function useProjectImage(image?: string | null, liveUrl?: string | null): string | null {
  const hasDbImage = Boolean(image && image.trim() !== "" && !image.includes("placeholder"))
  const [ogImage, setOgImage] = useState<string | null>(null)

  useEffect(() => {
    if (hasDbImage || !liveUrl) {
      setOgImage(null)
      return
    }

    let active = true
    const encoded = encodeURIComponent(liveUrl)

    fetch(`/api/og-image?url=${encoded}`)
      .then((res) => (res.ok ? res.json() : { ogImage: null }))
      .then((data: { ogImage?: string | null }) => {
        if (active && data?.ogImage) {
          setOgImage(data.ogImage)
        }
      })
      .catch(() => {
        // * Silencioso: si falla el respaldo og:image se mantiene null
      })

    return () => {
      active = false
    }
  }, [hasDbImage, liveUrl])

  if (hasDbImage) {
    return image!.trim()
  }

  return ogImage
}
