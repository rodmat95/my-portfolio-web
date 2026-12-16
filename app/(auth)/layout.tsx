import type React from "react"
import type { Metadata } from "next"

// * Evita la indexación de pantallas de autenticación y recuperación
export const metadata: Metadata = {
  title: "Acceso",
  robots: {
    index: false,
    follow: false,
  },
}

export default function AuthGroupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
