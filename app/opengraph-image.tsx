import { ImageResponse } from "next/og"

export const alt = "Rodrigo Chavarry | Desarrollador Web Full Stack — Rodmat95"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

// * Genera tarjeta Open Graph dinámica de 1200x630 (<100 KB)
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #090d16 0%, #111827 55%, #1e293b 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Rodmat95</span>
            <span style={{ color: "#38bdf8" }}>.dev</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(56, 189, 248, 0.35)",
              background: "rgba(56, 189, 248, 0.12)",
              color: "#7dd3fc",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            Portafolio Profesional
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Rodrigo Chavarry
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#cbd5e1",
              lineHeight: 1.35,
              maxWidth: 920,
            }}
          >
            Desarrollador Web Full Stack — Aplicaciones modernas, rápidas y escalables con React, Next.js y TypeScript.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: 28,
            fontSize: 24,
            color: "#94a3b8",
          }}
        >
          <span>React • Next.js • TypeScript • Supabase</span>
          <span>Perú</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
