import { NextRequest, NextResponse } from "next/server"

// * [SECURITY] Bloquea IPs privadas o locales para prevenir SSRF
function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase()
  if (lower === "localhost" || lower === "127.0.0.1" || lower === "::1" || lower.endsWith(".local")) {
    return true
  }
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number)
    if (a === 10 || a === 127 || a === 0) return true
    if (a === 172 && b >= 16 && b <= 31) return true
    if (a === 192 && b === 168) return true
    if (a === 169 && b === 254) return true
  }
  return false
}

// * Extrae el contenido de meta og:image o twitter:image del HTML
function extractOgImage(html: string, baseUrl: string): string | null {
  const metaPatterns = [
    /<meta[^>]+(?:property|name)=["'](?:og:image|og:image:url|twitter:image)["'][^>]+content=["']([^"']+)["'][^>]*>/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image|og:image:url|twitter:image)["'][^>]*>/i,
  ]

  for (const pattern of metaPatterns) {
    const match = html.match(pattern)
    if (match?.[1]) {
      try {
        return new URL(match[1].trim(), baseUrl).toString()
      } catch {
        return null
      }
    }
  }
  return null
}

export async function GET(request: NextRequest) {
  const targetUrl = request.nextUrl.searchParams.get("url")
  if (!targetUrl) {
    return NextResponse.json({ ogImage: null }, { status: 400 })
  }

  let parsedUrl: URL
  try {
    parsedUrl = new URL(targetUrl)
  } catch {
    return NextResponse.json({ ogImage: null }, { status: 400 })
  }

  if ((parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") || isPrivateOrLocalHostname(parsedUrl.hostname)) {
    return NextResponse.json({ ogImage: null }, { status: 400 })
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 5000)

  try {
    const response = await fetch(parsedUrl.toString(), {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
    })

    if (!response.ok) {
      return NextResponse.json({ ogImage: null }, { status: 200 })
    }

    const contentType = response.headers.get("content-type") || ""
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml+xml")) {
      return NextResponse.json({ ogImage: null }, { status: 200 })
    }

    const html = await response.text()
    const ogImage = extractOgImage(html, response.url || parsedUrl.toString())

    return NextResponse.json(
      { ogImage },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
        },
      }
    )
  } catch {
    return NextResponse.json({ ogImage: null }, { status: 200 })
  } finally {
    clearTimeout(timeout)
  }
}
