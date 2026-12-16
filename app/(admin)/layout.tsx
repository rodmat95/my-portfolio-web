import type React from "react"
import type { Metadata } from "next"

// * Evita la indexación de rutas privadas del panel administrativo
export const metadata: Metadata = {
  title: "Panel de Administración",
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
