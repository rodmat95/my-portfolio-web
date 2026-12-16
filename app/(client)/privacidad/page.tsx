import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Información sobre el tratamiento de datos personales en el portafolio profesional de Rodrigo Chavarry conforme a la Ley N.° 29733 de Perú.",
  alternates: {
    canonical: "/privacidad",
  },
}

// * Página de Política de Privacidad del portafolio
export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/75 hover:text-primary transition-colors mb-6 py-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Política de Privacidad</h1>
          <p className="text-sm text-foreground/75 mt-2">
            Última actualización: diciembre de 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Responsable del tratamiento</h2>
          <p className="text-foreground/80 leading-relaxed">
            El responsable del tratamiento de los datos personales recopilados a través de este sitio web es{" "}
            <strong>Rodrigo Chavarry</strong>, desarrollador web con residencia en Perú. Puedes contactarme en cualquier
            momento mediante el correo{" "}
            <a href="mailto:rodmat0905@gmail.com" className="underline hover:text-primary">
              rodmat0905@gmail.com
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Datos que se recopilan y finalidad</h2>
          <p className="text-foreground/80 leading-relaxed">
            Cuando envías una consulta a través del formulario de contacto, se recopilan únicamente los datos que tú
            proporcionas: <strong>nombre</strong>, <strong>correo electrónico</strong> y <strong>mensaje</strong>.
            Estos datos se utilizan exclusivamente para responder a tu solicitud, cotización o propuesta profesional. No
            se venden ni se ceden con fines comerciales o publicitarios.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Base legal y normativa aplicable</h2>
          <p className="text-foreground/80 leading-relaxed">
            El tratamiento se realiza sobre la base de tu consentimiento libre y expreso al enviar el formulario de
            contacto, en cumplimiento de la Ley N.° 29733 (Ley de Protección de Datos Personales del Perú) y principios
            internacionales de privacidad equivalentes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Proveedores y almacenamiento</h2>
          <p className="text-foreground/80 leading-relaxed">
            Para gestionar las consultas y el funcionamiento del sitio se utilizan servicios tecnológicos de terceros:
          </p>
          <ul className="list-disc pl-6 space-y-1 text-foreground/80">
            <li>
              <strong>Vercel</strong> (alojamiento web y analítica agregada sin cookies de seguimiento).
            </li>
            <li>
              <strong>Supabase</strong> (almacenamiento seguro de los mensajes enviados desde el formulario).
            </li>
            <li>
              <strong>Resend</strong> (entrega de notificaciones por correo electrónico).
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Cookies y privacidad de navegación</h2>
          <p className="text-foreground/80 leading-relaxed">
            Este portafolio no utiliza cookies de publicidad, rastreadores de terceros ni píxeles de seguimiento. Las
            preferencias visuales (tema claro/oscuro e idioma) se guardan únicamente en el almacenamiento local de tu
            navegador, y las métricas de rendimiento se recopilan de forma anónima sin cookies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Plazo de conservación y derechos</h2>
          <p className="text-foreground/80 leading-relaxed">
            Tus datos de contacto se conservan únicamente durante el tiempo necesario para atender tu consulta o
            mantener la comunicación profesional. Puedes solicitar en cualquier momento el acceso, rectificación o
            eliminación definitiva de tus datos escribiendo a{" "}
            <a href="mailto:rodmat0905@gmail.com" className="underline hover:text-primary">
              rodmat0905@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
