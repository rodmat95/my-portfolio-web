"use server"

import { headers } from "next/headers"
import { createClient } from "@supabase/supabase-js"
import { z } from "zod"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY || ""
)

// * Configuración de protección anti-spam (tiempo mínimo y rate limiting por IP)
const MIN_FORM_FILL_TIME_MS = 3000
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutos
const RATE_LIMIT_MAX_REQUESTS = 3
const rateLimitStore = new Map<string, number[]>()

// * Escapa caracteres HTML para evitar inyección en el cuerpo del correo
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

// * Verifica y registra límite de envíos por IP en memoria
function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const recentTimestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  )

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recentTimestamps)
    return false
  }

  recentTimestamps.push(now)
  rateLimitStore.set(ip, recentTimestamps)

  // * Limpieza básica para evitar crecimiento indefinido en memoria
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      if (timestamps.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(key)
      }
    }
  }

  return true
}

// * Esquema de validación del formulario de contacto en servidor
const contactFormSchema = z.object({
  name: z.string().trim().min(2, { message: "El nombre debe tener al menos 2 caracteres" }).max(100),
  email: z.string().trim().email({ message: "Por favor ingresa un correo electrónico válido" }).max(150),
  message: z.string().trim().min(10, { message: "El mensaje debe tener al menos 10 caracteres" }).max(3000),
})

// * Función auxiliar para enviar notificación por WhatsApp usando CallMeBot
async function sendWhatsAppNotification(name: string, email: string, message: string): Promise<void> {
  const phone = process.env.CALLMEBOT_PHONE
  const apiKey = process.env.CALLMEBOT_API_KEY

  if (!phone || !apiKey) {
    console.warn("⚠️ CallMeBot no configurado (falta CALLMEBOT_PHONE o CALLMEBOT_API_KEY en variables de entorno)")
    return
  }

  const text = `📬 *Nuevo mensaje de contacto en el Portafolio*\n\n` +
    `👤 *De:* ${name}\n` +
    `📧 *Email:* ${email}\n` +
    `💬 *Mensaje:*\n${message}`

  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(text)}&apikey=${apiKey}`

  try {
    const res = await fetch(url, { method: "GET" })
    if (!res.ok) {
      const errorText = await res.text()
      console.error("Error en la respuesta de CallMeBot:", errorText)
    } else {
      console.log("Notificación de WhatsApp enviada correctamente vía CallMeBot")
    }
  } catch (err) {
    console.error("Error al conectar con CallMeBot:", err)
  }
}

// * Tipo para los datos del formulario
export type ContactFormData = z.infer<typeof contactFormSchema>

// * Tipo para la respuesta
export type SubmissionResponse = {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export async function submitContactForm(formData: FormData): Promise<SubmissionResponse> {
  try {
    // * 1. Verificación honeypot (campo trampa oculto para bots)
    const honeypot = String(formData.get("website") || "").trim()
    if (honeypot.length > 0) {
      return {
        success: true,
        message: "¡Mensaje enviado! Gracias por contactarme, responderé a la brevedad.",
      }
    }

    // * 2. Verificación de tiempo mínimo de rellenado
    const formLoadedAtRaw = formData.get("formLoadedAt")
    const formLoadedAt = formLoadedAtRaw ? Number(formLoadedAtRaw) : 0
    if (formLoadedAt > 0 && Date.now() - formLoadedAt < MIN_FORM_FILL_TIME_MS) {
      return {
        success: false,
        message: "El envío fue demasiado rápido. Por favor revisa tus datos e intenta nuevamente.",
      }
    }

    // * 3. Límite de envíos (rate limiting) por IP en servidor
    const requestHeaders = await headers()
    const forwardedFor = requestHeaders.get("x-forwarded-for")
    const clientIp = forwardedFor?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown"
    if (!checkRateLimit(clientIp)) {
      return {
        success: false,
        message: "Has enviado demasiados mensajes en poco tiempo. Por favor intenta nuevamente en unos minutos.",
      }
    }

    // * 4. Extraer y validar datos del formulario en servidor
    const data = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    }

    const validationResult = contactFormSchema.safeParse(data)

    if (!validationResult.success) {
      return {
        success: false,
        message: "Por favor corrige los errores en el formulario",
        errors: validationResult.error.flatten().fieldErrors,
      }
    }

    const validData = validationResult.data

    // * Modo prueba / Sandbox únicamente fuera de producción
    const isTestMode =
      process.env.NODE_ENV !== "production" &&
      (validData.email.endsWith("@example.com") || validData.email.endsWith("@test.com"))

    if (isTestMode) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      return {
        success: true,
        message: "¡Mensaje de prueba procesado correctamente por el servidor!",
      }
    }

    // * 5. Insertar datos validados en Supabase
    const { error } = await supabase.from("contact").insert([
      {
        name: validData.name,
        email: validData.email,
        message: validData.message,
      },
    ])

    // * 6. Enviar email con Resend y WhatsApp con CallMeBot (sin bloquear si falla alguno)
    if (!error) {
      const safeName = escapeHtml(validData.name)
      const safeEmail = escapeHtml(validData.email)
      const safeMessage = escapeHtml(validData.message).replace(/\n/g, "<br />")

      try {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact Form <onboarding@resend.dev>",
          to: process.env.CONTACT_EMAIL || "delivered@resend.dev",
          replyTo: validData.email,
          subject: `Nuevo mensaje de: ${validData.name}`,
          html: `
            <h1>Nuevo Mensaje de Contacto</h1>
            <p><strong>Nombre:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Mensaje:</strong></p>
            <p>${safeMessage}</p>
          `,
        })
      } catch (emailError) {
        console.error("❌ Error CRÍTICO al enviar email con Resend:", emailError)
      }

      try {
        await sendWhatsAppNotification(validData.name, validData.email, validData.message)
      } catch (whatsappError) {
        console.error("❌ Error al enviar mensaje por WhatsApp con CallMeBot:", whatsappError)
      }
    } else {
      console.error("❌ Error al guardar en Supabase, omitiendo envío de notificaciones:", error)
      return {
        success: false,
        message: "Hubo un problema al enviar tu mensaje. Por favor intenta nuevamente.",
      }
    }

    return {
      success: true,
      message: "¡Mensaje enviado! Gracias por contactarme, responderé a la brevedad.",
    }
  } catch (error) {
    console.error("Error inesperado en el envío del formulario de contacto:", error)
    return {
      success: false,
      message: "Ocurrió un error inesperado. Por favor intenta nuevamente más tarde.",
    }
  }
}
