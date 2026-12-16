# Documentación Técnica y Despliegue

Este documento contiene los detalles técnicos del proyecto y las instrucciones para su configuración y despliegue.

> **Nota**: Si buscas información general sobre el autor o el propósito del portafolio, consulta el archivo [README.md](./README.md).

## Stack Tecnológico

El portafolio está construido utilizando un stack moderno y eficiente:

- **Core**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI**: [shadcn/ui](https://ui.shadcn.com/) (basado en Radix UI)
- **Base de Datos & Auth**: [Supabase](https://supabase.com/) (PostgreSQL, Authentication, Storage)
- **Email**: [Resend](https://resend.com/)

## Estructura del Proyecto

El proyecto está organizado bajo una arquitectura de **Monolito Modular Multi-Aplicación (Multi-App Modular Monolith)**. Para obtener un desglose detallado de la estructura de directorios y sus reglas críticas, consulta el archivo de documentación [ARCHITECTURE.md](./ARCHITECTURE.md).

## Configuración Local

Para ejecutar el proyecto en tu máquina local:

1.  **Prerrequisitos**: Asegúrate de tener Node.js y pnpm instalados.

2.  **Instalar dependencias**:
    ```bash
    pnpm install
    ```

3.  **Variables de Entorno**:
    Crea un archivo `.env.local` en la raíz con las siguientes credenciales:
    ```properties
    NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=tu-anon-key
    RESEND_API_KEY=re_123456789
    ```

4.  **Servidor de Desarrollo**:
    ```bash
    pnpm dev
    ```
    El sitio estará disponible en `http://localhost:3000`.

## Despliegue (Deployment)

El proyecto está configurado para desplegarse fácilmente en **Vercel**:

1.  Sube tu código a un repositorio de GitHub.
2.  Importa el proyecto en Vercel.
3.  Configura las **Environment Variables** (las mismas que en `.env.local`).
4.  Despliega. Vercel detectará automáticamente la configuración de Next.js.

### Notas de Seguridad
- El panel de administración (`/admin`) está protegido vía Middleware (`proxy.ts`) y Supabase Auth.
- Las imágenes se alojan en un bucket de Supabase Storage llamado `portfolio`.
- La base de datos utiliza RLS (Row Level Security) para proteger los datos.
- Cabeceras de seguridad HTTP (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) configuradas en `next.config.mjs`.
- El formulario de contacto cuenta con validación en servidor (`zod`), honeypot, tiempo mínimo de rellenado y rate limiting por IP.

## Variables de Entorno Adicionales para Producción

```properties
NEXT_PUBLIC_SITE_URL=https://rodmat95.vercel.app
CONTACT_EMAIL=rodmat0905@gmail.com
RESEND_FROM_EMAIL="Rodrigo Chavarry <onboarding@resend.dev>"
```

> Cuando migres al dominio propio (`https://rodmat95.dev`), actualiza `NEXT_PUBLIC_SITE_URL`, verifica el dominio en Resend (registros SPF, DKIM y DMARC) y actualiza `RESEND_FROM_EMAIL` a una dirección de tu dominio (ej. `hola@rodmat95.dev`).

## Estrategia de Respaldos (Backups) y Restauración

### Qué datos se perderían si se borra el proyecto
1. **Base de datos PostgreSQL en Supabase:** tablas de proyectos, mensajes de contacto y módulo de conocimiento (`knowledge`).
2. **Archivos en Supabase Storage:** imágenes subidas al bucket `portfolio`.
3. **Variables de entorno:** claves API (`RESEND_API_KEY`, Supabase keys, `CALLMEBOT_API_KEY`).

### Procedimiento de respaldo recomendado
1. **Base de datos (diario o semanal):**
   - En Supabase Pro: activar **Daily Backups** o **Point-in-Time Recovery (PITR)** en *Database → Backups*.
   - En Supabase Free: ejecutar periódicamente (manual o mediante GitHub Actions programado) un volcado cifrado hacia almacenamiento externo (Google Drive / S3 / R2):
     ```bash
     pg_dump "$SUPABASE_DB_URL" --clean --if-exists --no-owner -F c -f backup_$(date +%Y%m%d).dump
     ```
2. **Variables de entorno:** mantener una copia cifrada en un gestor de contraseñas (Bitwarden / 1Password), nunca en Git.
3. **Prueba de restauración:**
   ```bash
   pg_restore --clean --if-exists --no-owner -d "$TARGET_DB_URL" backup_YYYYMMDD.dump
   ```
   Verifica tras restaurar que las tablas `projects`, `contact` y `knowledge_*` contengan registros y que las políticas RLS sigan activas.