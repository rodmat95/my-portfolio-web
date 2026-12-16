import Link from "next/link"
import { ArrowLeft, Compass } from "lucide-react"

// * Página 404 personalizada (Next.js App Router responde automáticamente con HTTP 404 real)
export default function NotFound() {
  const quickLinks = [
    { href: "/#projects", label: "Proyectos" },
    { href: "/#about", label: "Sobre mí" },
    { href: "/#services", label: "Servicios" },
    { href: "/#contact", label: "Contacto" },
  ]

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-xl w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mx-auto">
          <Compass className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Error 404</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Página no encontrada
          </h1>
          <p className="text-base text-foreground/75 leading-relaxed">
            La dirección que buscas no existe o fue movida. Puedes volver al inicio o navegar directamente a una de
            las secciones del portafolio.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>

        <nav aria-label="Enlaces principales" className="pt-6 border-t flex flex-wrap items-center justify-center gap-6">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/75 hover:text-primary transition-colors py-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  )
}
