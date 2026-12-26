"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Skeleton } from "@/shared-ui/components/ui/skeleton"
import {
  getProjectPreviewUrl,
  useProjectOgFallback,
  type PreviewTheme,
} from "@/features/client/portfolio/presentation/hooks/use-project-image"

// * Caché en memoria de capturas ya descargadas (clave: url|theme) para apertura instantánea en modal
const loadedScreenshotCache = new Map<string, HTMLImageElement>()
const failedScreenshotCache = new Set<string>()
const PREVIEW_TIMEOUT_MS = 5000

interface ProjectPreviewCanvasProps {
  title: string
  liveUrl?: string | null
  fallbackImage?: string | null
  className?: string
  emptyLabel?: string
}

// * Dibuja la imagen en el canvas aplicando recorte proporcional tipo object-cover + object-top
function drawCoverTop(ctx: CanvasRenderingContext2D, img: HTMLImageElement, width: number, height: number) {
  const imgRatio = img.naturalWidth / img.naturalHeight
  const canvasRatio = width / height

  let sx = 0
  let sy = 0
  let sw = img.naturalWidth
  let sh = img.naturalHeight

  if (imgRatio > canvasRatio) {
    sw = img.naturalHeight * canvasRatio
    sx = (img.naturalWidth - sw) / 2
  } else {
    sh = img.naturalWidth / canvasRatio
    sy = 0
  }

  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height)
}

// * Componente de vista previa estilo Vercel: captura en vivo en <canvas> con fallback automático a og:image
export default function ProjectPreviewCanvas({
  title,
  liveUrl,
  fallbackImage,
  className = "",
  emptyLabel = "Sin vista previa",
}: ProjectPreviewCanvasProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const activeTheme: PreviewTheme = mounted && resolvedTheme === "dark" ? "dark" : "light"
  const previewUrl = getProjectPreviewUrl(liveUrl, activeTheme)

  const [status, setStatus] = useState<"loading" | "canvas" | "fallback">(() => {
    if (!previewUrl) return "fallback"
    if (failedScreenshotCache.has(previewUrl)) return "fallback"
    return "loading"
  })

  const [fallbackImgLoaded, setFallbackImgLoaded] = useState(false)
  const [fallbackImgError, setFallbackImgError] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // * Carga la captura desde /api/project-preview y la pinta en el canvas 1440x900
  useEffect(() => {
    setFallbackImgLoaded(false)
    setFallbackImgError(false)

    if (!previewUrl) {
      setStatus("fallback")
      return
    }

    if (failedScreenshotCache.has(previewUrl)) {
      setStatus("fallback")
      return
    }

    const cachedImg = loadedScreenshotCache.get(previewUrl)
    if (cachedImg && cachedImg.complete && cachedImg.naturalWidth > 0) {
      const canvas = canvasRef.current
      if (canvas) {
        const ctx = canvas.getContext("2d")
        if (ctx) {
          drawCoverTop(ctx, cachedImg, canvas.width, canvas.height)
          setStatus("canvas")
          return
        }
      }
    }

    let cancelled = false
    setStatus("loading")

    const img = new Image()
    img.decoding = "async"

    // * Límite máximo de 5s para la captura principal; si excede, pasa automáticamente al fallback og:image
    const timeoutId = window.setTimeout(() => {
      if (cancelled) return
      cancelled = true
      img.onload = null
      img.onerror = null
      img.src = ""
      failedScreenshotCache.add(previewUrl)
      setStatus("fallback")
    }, PREVIEW_TIMEOUT_MS)

    img.onload = () => {
      window.clearTimeout(timeoutId)
      if (cancelled) return

      if (img.naturalWidth === 0 || img.naturalHeight === 0) {
        failedScreenshotCache.add(previewUrl)
        setStatus("fallback")
        return
      }

      loadedScreenshotCache.set(previewUrl, img)

      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d")
      if (!ctx) {
        setStatus("fallback")
        return
      }

      drawCoverTop(ctx, img, canvas.width, canvas.height)
      setStatus("canvas")
    }

    img.onerror = () => {
      window.clearTimeout(timeoutId)
      if (cancelled) return
      failedScreenshotCache.add(previewUrl)
      setStatus("fallback")
    }

    img.src = previewUrl

    return () => {
      cancelled = true
      window.clearTimeout(timeoutId)
      img.onload = null
      img.onerror = null
    }
  }, [previewUrl])

  // * Solo consulta /api/og-image cuando la captura principal no está disponible o falla
  const { fallbackUrl, isCheckingFallback } = useProjectOgFallback(
    liveUrl,
    status === "fallback",
    fallbackImage
  )

  const showSkeleton =
    status === "loading" ||
    (status === "fallback" && isCheckingFallback) ||
    (status === "fallback" && Boolean(fallbackUrl) && !fallbackImgLoaded && !fallbackImgError)

  const showEmptyState =
    status === "fallback" && !isCheckingFallback && (!fallbackUrl || fallbackImgError)

  return (
    <div className="relative aspect-[16/10] w-full h-full overflow-hidden bg-background/50 after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-foreground/10">
      {/* Skeleton real con las mismas dimensiones exactas que la imagen */}
      {showSkeleton && (
        <Skeleton
          aria-hidden="true"
          className="absolute inset-0 z-10 w-full h-full rounded-none bg-muted-foreground/20"
        />
      )}

      {/* Canvas principal estilo Vercel (1440x900) */}
      <canvas
        ref={canvasRef}
        width={1440}
        height={900}
        role="img"
        aria-label={`Vista previa de ${title}`}
        className={`absolute inset-0 block w-full h-full object-cover object-top ${
          status === "canvas" ? "animate-blur-in opacity-100" : "opacity-0 pointer-events-none"
        } ${className}`}
      />

      {/* Respaldo automático: Open Graph (og:image) o imagen de BD */}
      {status === "fallback" && fallbackUrl && !fallbackImgError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fallbackUrl}
          alt={title}
          loading="lazy"
          decoding="async"
          onLoad={() => setFallbackImgLoaded(true)}
          onError={() => setFallbackImgError(true)}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ${
            fallbackImgLoaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}

      {/* Estado vacío si no existe ni captura ni og:image */}
      {showEmptyState && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
          {emptyLabel}
        </div>
      )}
    </div>
  )
}
