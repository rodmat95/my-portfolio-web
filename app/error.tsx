"use client"

import { useEffect } from "react"
import Link from "next/link"
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react"

// * Página de error global (500) con recuperación segura sin exponer detalles internos
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Error no controlado en la aplicación:", error.digest ?? error.message)
  }, [error])

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-xl w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-destructive/10 text-destructive mx-auto">
          <AlertTriangle className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-destructive">Error inesperado</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Algo salió mal
          </h1>
          <p className="text-base text-foreground/75 leading-relaxed">
            Ocurrió un problema temporal al cargar esta vista. Puedes intentar de nuevo o volver al inicio del
            portafolio.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Intentar de nuevo
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md text-base font-medium border border-border hover:bg-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  )
}
