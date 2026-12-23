// * Utilidades de validación de URLs públicas para prevenir ataques SSRF

export function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, "")
  if (
    lower === "localhost" ||
    lower === "127.0.0.1" ||
    lower === "::1" ||
    lower === "0.0.0.0" ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal")
  ) {
    return true
  }

  // * Bloquea rangos IPv6 locales (fc00::/7 y fe80::/10)
  if (lower.startsWith("fc") || lower.startsWith("fd") || lower.startsWith("fe80:")) {
    return true
  }

  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number)
    if (a === 10 || a === 127 || a === 0) return true
    if (a === 172 && b >= 16 && b <= 31) return true
    if (a === 192 && b === 168) return true
    if (a === 169 && b === 254) return true
    if (a === 100 && b >= 64 && b <= 127) return true
  }

  return false
}

// * Valida que una URL sea HTTP/HTTPS pública y segura para consultas desde el servidor
export function validatePublicHttpUrl(rawUrl: string | null): URL | null {
  if (!rawUrl || rawUrl.trim() === "") {
    return null
  }

  let parsedUrl: URL
  try {
    parsedUrl = new URL(rawUrl.trim())
  } catch {
    return null
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return null
  }

  if (isPrivateOrLocalHostname(parsedUrl.hostname)) {
    return null
  }

  return parsedUrl
}
