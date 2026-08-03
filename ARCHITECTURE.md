# Arquitectura del Proyecto: Monolito Modular Multi-Aplicación (Multi-App Modular Monolith)

Este documento define la arquitectura y estructura de directorios del proyecto. **Debe ser leído y respetado antes de realizar cualquier modificación estructural o agregar nuevas funcionalidades.**

## 1. Visión General
El proyecto sigue un modelo de **Monolito Modular** adaptado para las reglas estrictas de Next.js (App Router). 
Consiste en dos aplicaciones lógicas compartiendo el mismo repositorio:
- **Client (Visitante)**: El portafolio público y showcase.
- **Admin (Dashboard)**: Panel de administración protegido.

Utiliza principios de **Clean Architecture** (Dominio, Datos, Presentación) divididos verticalmente por **Features**.

## 2. Estructura de Carpetas

```text
/
├── app/                        # Enrutamiento de Next.js (App Router)
│   ├── (client)/               # Rutas, layouts y páginas del cliente
│   ├── (admin)/                # Rutas, layouts y páginas del admin
│   └── (auth)/                 # Rutas de autenticación (Login, Reset password, Confirm API)
│
├── core/                       # Código transversal de infraestructura
│   ├── shared/                 # Configuración de BD, clientes API, utilidades genéricas
│   │   └── i18n/               # Archivos JSON de traducción compartidos (es.json, en.json)
│   ├── client/                 # Utilidades exclusivas del cliente
│   └── admin/                  # Utilidades exclusivas del admin
│
├── features/                   # Módulos de negocio (Clean Architecture)
│   ├── shared/                 # Features comunes (ej. auth)
│   │   ├── domain/             # Entidades y Casos de uso
│   │   ├── data/               # Datasources (Llamadas a Supabase)
│   │   └── presentation/       # Vistas compartidas
│   │
│   ├── client/                 # Features exclusivas del cliente (ej. portfolio-showcase)
│   └── admin/                  # Features exclusivas del admin (ej. content-manager)
│
├── public/                     # Archivos estáticos expuestos en URL (Exigencia de Next.js)
│   ├── client/                 # Assets visuales de la aplicación del visitante
│   ├── admin/                  # Assets visuales del panel de control
│   └── shared/                 # Assets generales del sitio (favicon, logos globales)
│
└── shared-ui/                  # Design System (shadcn/ui, tailwind config, iconos)
    ├── components/             # Componentes puros (Botones, forms)
    ├── hooks/                  # Hooks visuales
    └── theme/                  # Configuración de estilos
```

## 3. Reglas Críticas
1. **Rutas (app/)**: Solo debe contener archivos relacionados con enrutamiento (`page.tsx`, `layout.tsx`, `route.ts`). La lógica de negocio o componentes complejos **NO** deben vivir aquí. Deben importarse desde `features/` o `shared-ui/`.
2. **Features**: Toda funcionalidad nueva se añade como una carpeta en `features/`. Debe mantener la separación interna: `domain` (lógica pura sin UI), `data` (fetching de APIs), `presentation` (UI específica acoplada a la feature).
3. **UI Compartida**: Ningún componente en `shared-ui/` debe depender de `features/` o hacer llamadas directas a la base de datos o utilidades complejas de negocio. Deben ser componentes aislados y agnósticos (dumb components) que reciben data a través de `props`.
4. **Traducciones (i18n)**: Los archivos de idioma deben vivir exclusivamente en `core/shared/i18n/` y nunca sueltos en el root del proyecto.
5. **Archivos Estáticos (public/)**: La carpeta `/public` debe permanecer en la raíz para que Next.js compile los enlaces, pero sus elementos internos deben organizarse estrictamente en `public/client/`, `public/admin/` o `public/shared/`.
