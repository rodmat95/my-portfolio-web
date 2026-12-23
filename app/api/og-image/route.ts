import { NextRequest, NextResponse } from "next/server"
import { validatePublicHttpUrl } from "@/core/shared/lib/url-security"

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
  const parsedUrl = validatePublicHttpUrl(request.nextUrl.searchParams.get("url"))
  if (!parsedUrl) {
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
