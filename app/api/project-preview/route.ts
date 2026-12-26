import { NextRequest, NextResponse } from "next/server"
import { validatePublicHttpUrl } from "@/core/shared/lib/url-security"

// * Proxy de capturas en vivo (1440x900, light/dark) cacheado en CDN para renderizado en canvas sin CORS
export async function GET(request: NextRequest) {
  const parsedUrl = validatePublicHttpUrl(request.nextUrl.searchParams.get("url"))
  if (!parsedUrl) {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 })
  }

  const rawTheme = request.nextUrl.searchParams.get("theme")
  const colorScheme = rawTheme === "dark" ? "dark" : "light"

  const microlinkUrl = new URL("https://api.microlink.io/")
  microlinkUrl.searchParams.set("url", parsedUrl.toString())
  microlinkUrl.searchParams.set("screenshot", "true")
  microlinkUrl.searchParams.set("meta", "false")
  microlinkUrl.searchParams.set("embed", "screenshot.url")
  microlinkUrl.searchParams.set("viewport.width", "1440")
  microlinkUrl.searchParams.set("viewport.height", "900")
  microlinkUrl.searchParams.set("colorScheme", colorScheme)
  // * Espera a que la red y la hidratación de SPAs terminen antes de capturar
  microlinkUrl.searchParams.set("waitUntil", "networkidle2")
  microlinkUrl.searchParams.set("waitForTimeout", "1000")

  const headers: HeadersInit = {
    Accept: "image/webp,image/png,image/*;q=0.8",
  }

  // * Clave API opcional solo en servidor (nunca expuesta al cliente)
  if (process.env.MICROLINK_API_KEY) {
    headers["x-api-key"] = process.env.MICROLINK_API_KEY
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 12000)

  try {
    const response = await fetch(microlinkUrl.toString(), {
      signal: controller.signal,
      headers,
      redirect: "follow",
    })

    if (!response.ok) {
      return NextResponse.json({ error: "Screenshot unavailable" }, { status: 502 })
    }

    const contentType = response.headers.get("content-type") || ""
    if (!contentType.startsWith("image/")) {
      return NextResponse.json({ error: "Invalid screenshot response" }, { status: 502 })
    }

    const imageBuffer = await response.arrayBuffer()
    if (imageBuffer.byteLength === 0) {
      return NextResponse.json({ error: "Empty screenshot" }, { status: 502 })
    }

    return new NextResponse(imageBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        // * Caché de 7 días en CDN y 30 días en revalidación para evitar peticiones repetidas
        "Cache-Control": "public, s-maxage=604800, stale-while-revalidate=2592000",
        "X-Content-Type-Options": "nosniff",
      },
    })
  } catch {
    return NextResponse.json({ error: "Screenshot timeout or network error" }, { status: 502 })
  } finally {
    clearTimeout(timeout)
  }
}
