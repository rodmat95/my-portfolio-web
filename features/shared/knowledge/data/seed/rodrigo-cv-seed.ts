// * [SEED DATA] Datos consolidados de los 3 CVs + Perfil LinkedIn (Linkedin.html) de Rodrigo Chavarry

export const RODRIGO_CV_SEED = {
  "profile": {
    "profile_key": "primary",
    "full_name": "Rodrigo Alonso Chavarry Ortiz Arrieta",
    "headline": "Especialista en Infraestructura TI, Soporte Técnico N2 & Desarrollador de Software",
    "short_bio": "Profesional en TI y estudiante de Ingeniería de Sistemas con experiencia en infraestructura cloud, ciberseguridad, soporte técnico N2 en entornos bancarios y aseguradores, gestión patrimonial y desarrollo e implementación de sistemas web y comerciales.",
    "extended_bio": "Especialista en Infraestructura TI, Soporte Técnico Nivel 2 (N2) e Implementación de Sistemas con experiencia comprobada en los sectores bancario (MiBanco, BBVA), asegurador (Pacífico Seguros), salud pública (EsSalud), soporte técnico Apple (iSupport), soporte comercial fintech (BIO / IziPay) y desarrollo de soluciones comerciales (Octa Inversiones, Código 10.32). Gestiona entornos híbridos y virtualización en Azure Virtual Desktop (AVD) y VMware vSphere, administración de identidades con Active Directory y Microsoft Entra ID bajo marcos Zero Trust, y gestión centralizada de endpoints con Microsoft Intune y SCCM. Combina la operación bajo metodologías ITSM (Jira, Ivanti, cumplimiento de SLA) con automatización en PowerShell, Batch y Python, así como desarrollo full-stack con TypeScript, Next.js, React, Node.js, Java y Supabase.",
    "location": "Lima, Perú",
    "email": "rodmat0905@gmail.com",
    "phone": "+51 982199257",
    "availability_status": "En ejercicio activo (Stefanini LATAM / MiBanco) y cursando Ingeniería de Sistemas en UPC (2025 - 2028)",
    "values_and_work_style": "Enfoque en continuidad operativa del servicio, cumplimiento estricto de SLA bajo metodologías ITSM, seguridad Zero Trust, automatización de tareas repetitivas para optimizar tiempos de diagnóstico, conciliación y trazabilidad documental de activos, elaboración de documentación operativa clara y capacitación accesible a usuarios finales.",
    "career_goals": "Consolidar su carrera en Infraestructura TI, Cloud (Microsoft Azure), Ciberseguridad, Datos/IA aplicada e Ingeniería de Software/Automatización mientras culmina Ingeniería de Sistemas en la UPC.",
    "languages": [
      {
        "name": "Español",
        "level": "Nativo"
      },
      {
        "name": "Inglés",
        "level": "Intermedio técnico (lectura de documentación y manuales)"
      }
    ],
    "social_links": {
      "linkedin": "https://www.linkedin.com/in/rodrigochavarry/",
      "portfolio": "https://rodmat95.vercel.app",
      "email": "rodmat0905@gmail.com",
      "phone": "+51 982199257"
    },
    "visibility": "public_ai" as const
  },
  "experiences": [
    {
      "slug": "stefanini-latam-mibanco-2025",
      "company": "Stefanini LATAM",
      "client_company": "MiBanco",
      "role": "Soporte Técnico N2 / On-Site - Infraestructura, Cloud & Operaciones",
      "employment_type": "Tiempo completo",
      "modality": "Presencial y Remoto nacional",
      "location": "Surquillo, Lima, Perú",
      "start_date": "2025-07-01",
      "end_date": null,
      "is_current": true,
      "summary": "Soporte técnico de Nivel 2 en entorno bancario bajo procesos ITSM (7 a 12 casos diarios a nivel nacional), administración de virtualización/cloud, gestión de identidades y automatización operativa.",
      "responsibilities": [
        "Brindar soporte técnico de Nivel 2 presencial y remoto a colaboradores a nivel nacional (7 a 12 casos diarios), gestionando incidencias bajo procesos ITSM mediante Jira e Ivanti.",
        "Administrar infraestructura de virtualización y escritorios virtuales en Azure Virtual Desktop (AVD) y VMware para más de 1,500 usuarios.",
        "Gestionar cuentas, credenciales, grupos de seguridad y unidades organizativas (OU) en Active Directory (ADUC, GPO) y Microsoft Entra ID bajo controles de acceso Zero Trust.",
        "Desplegar paquetes de software, parches de seguridad, optimizaciones de Windows y políticas BitLocker mediante SCCM y Microsoft Intune.",
        "Mantener y asegurar soluciones de acceso remoto corporativo mediante Cisco Secure Client y GlobalProtect VPN.",
        "Coordinar de forma directa escalamientos de alta complejidad con los equipos de infraestructura y redes."
      ],
      "achievements": [
        "Redujo en un 35% el tiempo de diagnóstico operativo mediante scripts personalizados en PowerShell y Batch para automatizar tareas repetitivas y consultas masivas de dominio.",
        "Logró entre un 90% y 92% de resolución efectiva en primer contacto y cumplimiento estricto de SLA sobre 1,000 endpoints usando Jira e Ivanti."
      ],
      "technologies": [
        "Azure Virtual Desktop",
        "VMware vSphere",
        "Active Directory",
        "Microsoft Entra ID",
        "Microsoft Intune",
        "SCCM",
        "PowerShell",
        "Batch",
        "BitLocker",
        "Cisco Secure Client",
        "GlobalProtect VPN",
        "Jira Service Desk",
        "Ivanti",
        "Windows"
      ],
      "visibility": "public_ai" as const,
      "display_order": 1
    },
    {
      "slug": "sr-soluciones-pacifico-seguros-2025",
      "company": "S&R Soluciones y Servicios T.I",
      "client_company": "Pacífico Seguros",
      "role": "Soporte Técnico N2 - Proyecto de Renovación y Despliegue Tecnológico",
      "employment_type": "Tiempo completo / Proyecto",
      "modality": "Presencial",
      "location": "San Isidro, Lima, Perú",
      "start_date": "2025-06-01",
      "end_date": "2025-07-01",
      "is_current": false,
      "summary": "Despliegue masivo de laptops corporativas con Windows 11 Enterprise, enrolamiento MDM en Microsoft Intune, configuración de OneDrive/HPIA, control automatizado de inventario y borrado seguro en el sector asegurador.",
      "responsibilities": [
        "Ejecutar el despliegue masivo, preparación y configuración inicial de laptops corporativas con Windows 11 Enterprise, accesos corporativos y OneDrive.",
        "Gestionar el enrolamiento masivo de dispositivos en Microsoft Intune aplicando directivas de seguridad y asignación automatizada de perfiles.",
        "Realizar actualización de drivers y firmware mediante HP Image Assistant (HPIA).",
        "Ejecutar retiro, cifrado BitLocker y borrado seguro de datos en equipos obsoletos para garantizar la trazabilidad del inventario.",
        "Elaborar documentación técnica, actas de entrega y registros necesarios para el seguimiento del proyecto."
      ],
      "achievements": [
        "Completó el despliegue y configuración de aproximadamente 700 laptops corporativas con Windows 11 Enterprise en 30 días.",
        "Desarrolló una herramienta automatizada en Excel con dashboards para el control exacto del stock de 500 equipos devueltos.",
        "Ejecutó el retiro, cifrado BitLocker y borrado seguro de 300 equipos obsoletos cumpliendo políticas de ciberseguridad."
      ],
      "technologies": [
        "Windows 11 Enterprise",
        "Microsoft Intune",
        "OneDrive",
        "HP Image Assistant (HPIA)",
        "BitLocker",
        "Microsoft Excel (Dashboards/VBA)"
      ],
      "visibility": "public_ai" as const,
      "display_order": 2
    },
    {
      "slug": "sr-soluciones-bbva-2025",
      "company": "S&R Soluciones y Servicios T.I",
      "client_company": "BBVA",
      "role": "Soporte Técnico N2 On-Site - Habilitación Operativa",
      "employment_type": "Tiempo completo / Proyecto",
      "modality": "Presencial",
      "location": "San Isidro, Lima, Perú",
      "start_date": "2025-05-01",
      "end_date": "2025-06-01",
      "is_current": false,
      "summary": "Soporte técnico presencial a colaboradores de nuevo ingreso en sede bancaria corporativa, habilitación operativa de estaciones de trabajo, gestión de entrega de equipos y coordinación de escalamientos.",
      "responsibilities": [
        "Realizar montaje y configuración presencial de estaciones de trabajo, monitores, periféricos y aplicaciones corporativas esenciales para nuevos ingresos.",
        "Impartir inducción inicial y capacitación directa a usuarios finales sobre herramientas operativas, credenciales corporativas y acceso a sistemas internos.",
        "Gestionar la entrega y disponibilidad de equipos asegurando la continuidad operativa.",
        "Coordinar escalamientos con áreas de infraestructura y soporte especializado para incidentes complejos."
      ],
      "achievements": [
        "Habilitó operativamente más de 200 puestos de trabajo de nuevos colaboradores en sede bancaria corporativa.",
        "Resolvió incidencias de conectividad, credenciales de dominio y acceso a aplicaciones en menos de 20 minutos promedio por usuario."
      ],
      "technologies": [
        "Windows",
        "Active Directory",
        "Redes Corporativas",
        "Soporte On-Site",
        "Periféricos"
      ],
      "visibility": "public_ai" as const,
      "display_order": 3
    },
    {
      "slug": "essalud-digitador-inventario-2025",
      "company": "EsSalud",
      "client_company": "",
      "role": "Digitador para Inventario Patrimonial",
      "employment_type": "Contrato temporal",
      "modality": "Híbrido",
      "location": "Jesús María, Lima, Perú",
      "start_date": "2025-03-01",
      "end_date": "2025-04-01",
      "is_current": false,
      "summary": "Ingreso, validación y consolidación de datos en la plataforma institucional para el proceso de inventario de bienes patrimoniales y generación de reportes de seguimiento.",
      "responsibilities": [
        "Realizar el ingreso, validación y consolidación de datos en la plataforma institucional de inventario patrimonial.",
        "Colaborar con el equipo de control patrimonial para asegurar la exactitud e integridad de los registros.",
        "Contribuir en la generación de reportes de seguimiento utilizados en procesos de control y supervisión."
      ],
      "achievements": [
        "Aseguró la consistencia y exactitud de los registros consolidados de bienes patrimoniales en la plataforma institucional."
      ],
      "technologies": [
        "Microsoft Excel",
        "Plataforma Institucional EsSalud",
        "Control de Inventarios"
      ],
      "visibility": "public_ai" as const,
      "display_order": 4
    },
    {
      "slug": "essalud-tecnico-patrimonial-2025",
      "company": "EsSalud",
      "client_company": "",
      "role": "Técnico Administrativo en Gestión Patrimonial",
      "employment_type": "Contrato temporal",
      "modality": "Presencial",
      "location": "Jesús María, Lima, Perú",
      "start_date": "2025-02-01",
      "end_date": "2025-03-01",
      "is_current": false,
      "summary": "Soporte en la gestión y control del inventario de bienes muebles patrimoniales, conciliación física/documental de activos y apoyo a procesos de auditoría interna.",
      "responsibilities": [
        "Registrar y actualizar información de bienes muebles patrimoniales en los sistemas institucionales.",
        "Coordinar con distintas áreas para la conciliación física y documental de activos.",
        "Participar en la elaboración de reportes de control y en el apoyo a procesos de auditoría interna."
      ],
      "achievements": [
        "Contribuyó a la conciliación física y documental de activos para respaldar procesos de auditoría interna."
      ],
      "technologies": [
        "Gestión Patrimonial",
        "Auditoría Interna",
        "Reportes de Control"
      ],
      "visibility": "public_ai" as const,
      "display_order": 5
    },
    {
      "slug": "isupport-asistente-tecnico-2024",
      "company": "iSupport",
      "client_company": "",
      "role": "Asistente Técnico de Diagnóstico y Hardware",
      "employment_type": "Tiempo completo",
      "modality": "Presencial",
      "location": "Lima Cercado, Lima, Perú",
      "start_date": "2024-01-01",
      "end_date": "2024-03-01",
      "is_current": false,
      "summary": "Diagnóstico técnico, mantenimiento preventivo y reparación correctiva de hardware y software en dispositivos Apple (iPhone, iPad, iMac, Mac) con pruebas técnicas integrales y atención directa.",
      "responsibilities": [
        "Realizar diagnósticos técnicos y reparaciones de hardware y software en dispositivos Apple (iPhone, iPad, iMac, Mac) y equipos corporativos.",
        "Ejecutar tareas de mantenimiento preventivo y correctivo verificando el funcionamiento mediante pruebas técnicas integrales posteriores a cada intervención.",
        "Brindar atención presencial y asesoría técnica personalizada explicando de forma accesible las soluciones aplicadas."
      ],
      "achievements": [
        "Atendió y diagnosticó más de 150 dispositivos Apple y corporativos.",
        "Logró un índice del 95% de satisfacción del cliente mediante soporte técnico presencial y personalizado."
      ],
      "technologies": [
        "macOS",
        "iOS",
        "iPadOS",
        "Hardware Apple (iPhone, iPad, iMac)",
        "Diagnóstico Técnico",
        "Atención al Cliente"
      ],
      "visibility": "public_ai" as const,
      "display_order": 6
    },
    {
      "slug": "bio-izipay-soporte-comercial-2021",
      "company": "BIO Business Intelligence Outsourcing",
      "client_company": "IziPay",
      "role": "Servicio de Soporte Comercial — Atención de Primer Nivel (N1)",
      "employment_type": "Jornada parcial",
      "modality": "Presencial",
      "location": "Surco, Lima, Perú",
      "start_date": "2021-12-01",
      "end_date": "2022-10-01",
      "is_current": false,
      "summary": "Soporte comercial y atención de primer nivel (N1) a la cartera de comercios clientes de IziPay, resolviendo consultas y solicitudes iniciales bajo protocolos establecidos y gestión CRM.",
      "responsibilities": [
        "Brindar atención de primer nivel (N1) a la cartera de comercios clientes de IziPay, dando la bienvenida bajo el speech y protocolos establecidos.",
        "Responder y gestionar solicitudes y consultas iniciales de los comercios apoyándose en herramientas de gestión de relaciones con clientes (CRM).",
        "Identificar las necesidades de cada comercio para ofrecer soluciones personalizadas y adicionales de forma efectiva.",
        "Asegurar la satisfacción del cliente y la atención oportuna en el primer contacto."
      ],
      "achievements": [
        "Sostuvo la atención de primer nivel y soporte comercial de forma continua durante 11 meses sobre la cartera asignada de comercios clientes de IziPay."
      ],
      "technologies": [
        "Soporte N1 / Primer Contacto",
        "CRM",
        "Soporte Comercial",
        "Atención al Cliente",
        "Cartera IziPay"
      ],
      "visibility": "public_ai" as const,
      "display_order": 7
    }
  ],
  "education": [
    {
      "slug": "upc-ingenieria-sistemas",
      "institution": "Universidad Peruana de Ciencias Aplicadas (UPC)",
      "degree": "Ingeniería de Sistemas (Systems Engineering)",
      "field_of_study": "Ingeniería de Sistemas y Tecnologías de Información",
      "education_level": "Pregrado (En curso)",
      "location": "Lima, Perú",
      "start_date": "2025-04-01",
      "end_date": "2028-09-01",
      "is_current": true,
      "description": "Formación universitaria en curso (abril 2025 – septiembre 2028 estimado) orientada a ingeniería de software, arquitectura de sistemas, infraestructura TI y gestión tecnológica.",
      "highlights": [
        "Estudiante activo desde abril de 2025 (egreso estimado septiembre 2028)",
        "Complementa formación técnica previa con experiencia laboral en banca, seguros y sector público"
      ],
      "visibility": "public_ai" as const,
      "display_order": 1
    },
    {
      "slug": "senati-desarrollo-software",
      "institution": "SENATI",
      "degree": "Técnico Profesional en Desarrollo de Software",
      "field_of_study": "Desarrollo de Software",
      "education_level": "Técnico Profesional (Constancia de Egresado)",
      "location": "Lima, Perú",
      "start_date": "2021-09-01",
      "end_date": "2024-06-01",
      "is_current": false,
      "description": "Carrera técnica (septiembre 2021 – junio 2024) con experiencia práctica en Java, JavaScript, SQL y Microsoft Azure. Aplicación de metodologías ágiles, ciclo de vida de desarrollo de software (SDLC) y calidad del software a través de proyectos reales y prácticas en empresas.",
      "highlights": [
        "Constancia de Egresado (junio de 2024)",
        "Base práctica en Java, JavaScript, SQL, Microsoft Azure y metodologías ágiles (SDLC)"
      ],
      "visibility": "public_ai" as const,
      "display_order": 2
    }
  ],
  "certifications": [
    {
      "slug": "cisco-introduction-to-iot",
      "name": "Introduction to IoT",
      "issuer": "Cisco",
      "issue_date": "2026-10-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.credly.com/badges/699c73a8-1430-4cf6-bbfd-493268bf733d/linked_in_profile",
      "skills": [
        "Transformación digital",
        "Internet de las cosas"
      ],
      "description": "Cisco verifies the earner of this badge successfully completed the Introduction to Internet of Things course. The holder of this student-level credential has introductory knowledge of IoT and has an understanding how it enables the Digital Transformation along with emerging technologies such as data analytics, AI/ML and the increased attention on cybersecurity. They understand the importance of Intent Based Networking to be able to connect and secure tens of billions of new devices with ease.",
      "visibility": "public_ai" as const,
      "display_order": 1
    },
    {
      "slug": "linkedin-seguridad-de-microsoft-esencial-conceptos-soluciones-y-proteccion-basad",
      "name": "Seguridad de Microsoft esencial: Conceptos, soluciones y protección basada en inteligencia artificial",
      "issuer": "LinkedIn",
      "issue_date": "2026-06-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/6fd80a72d8081bf62b894c92e8959b0fe8888166543f82766bfdf27d8e3b104c/",
      "skills": [
        "Seguridad de Microsoft",
        "Ciberseguridad"
      ],
      "description": "¡Acabo de terminar el curso «Seguridad de Microsoft esencial: Conceptos, soluciones y protección basada en inteligencia artificial» de Andreu Adrover Llinás y Bryan Li! Échale un vistazo: https://www.linkedin.com/learning/certificates/6fd80a72d8081bf62b894c92e8959b0fe8888166543f82766bfdf27d8e3b104c?trk=share_certificate #seguridaddemicrosoft #ciberseguridad.",
      "visibility": "public_ai" as const,
      "display_order": 2
    },
    {
      "slug": "linkedin-microsoft-azure-ia-esencial-introduccion-a-workloads-y-machine-learning",
      "name": "Microsoft Azure IA esencial: Introducción a Workloads y Machine Learning en Azure",
      "issuer": "LinkedIn",
      "issue_date": "2026-06-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/2dc719f8a49ae5fe741a41c57f390bce291d0428077129b1251f394a80e89ac5/",
      "skills": [
        "IA generativa",
        "IA responsable"
      ],
      "description": "¡He acabado el curso «Microsoft Azure IA esencial: Introducción a Workloads y Machine Learning en Azure»! Échale un vistazo: https://www.linkedin.com/learning/certificates/2dc719f8a49ae5fe741a41c57f390bce291d0428077129b1251f394a80e89ac5",
      "visibility": "public_ai" as const,
      "display_order": 3
    },
    {
      "slug": "linkedin-trucos-y-consejos-para-escribir-mejor-en-espanol",
      "name": "Trucos y consejos para escribir mejor en español",
      "issuer": "LinkedIn",
      "issue_date": "2026-03-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/8fdee8e888e1171eeca8efd8e9891349fac2e767fbd6c4793543accfb3dbb3c8/",
      "skills": [
        "Comunicación",
        "Redacción"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 4
    },
    {
      "slug": "project-management-institute-atencion-al-cliente-ideas-consejos-y-trucos",
      "name": "Atención al cliente: Ideas, consejos y trucos",
      "issuer": "Project Management Institute",
      "issue_date": "2026-03-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/95f8c0531066796cda606151787420b17b1781c41fd86c9caa0ccbf42766d63d/",
      "skills": [
        "Situaciones difíciles",
        "Relaciones con Clientes"
      ],
      "description": "¡Acabo de terminar el curso «Atención al cliente: Ideas, consejos y trucos» de Marc Alonso Martínez! Échale un vistazo: https://www.linkedin.com/learning/certificates/95f8c0531066796cda606151787420b17b1781c41fd86c9caa0ccbf42766d63d?trk=share_certificate #relacionesconclientes #serviciodeatenciónalcliente #situacionesdifíciles.",
      "visibility": "public_ai" as const,
      "display_order": 5
    },
    {
      "slug": "linkedin-atencion-al-cliente-escalation-specialist-esencial",
      "name": "Atención al cliente: Escalation specialist esencial",
      "issuer": "LinkedIn",
      "issue_date": "2026-03-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/13a02377a994c780f6bf37dcd39005caa8d55153ec2cd447ab1fb3c3fad7035d/",
      "skills": [
        "Gestión de conflictos con el cliente",
        "Atención al cliente"
      ],
      "description": "¡Acabo de terminar el curso «Atención al cliente: Escalation specialist esencial» de Jose Gaviero! Échale un vistazo: https://www.linkedin.com/learning/certificates/13a02377a994c780f6bf37dcd39005caa8d55153ec2cd447ab1fb3c3fad7035d?trk=share_certificate #gestióndeconflictosconelcliente #atenciónalcliente.",
      "visibility": "public_ai" as const,
      "display_order": 6
    },
    {
      "slug": "project-management-institute-fundamentos-de-kanban-para-desarrollo-de-software",
      "name": "Fundamentos de Kanban para desarrollo de software",
      "issuer": "Project Management Institute",
      "issue_date": "2026-03-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/10f274c5abe118224e49b55b6eb9ac0c36ca0cb355b38299a24a1e04f341ecf1/",
      "skills": [
        "Kanban"
      ],
      "description": "¡Acabo de terminar el curso «Fundamentos de Kanban para desarrollo de software» de Carlos Solís! Échale un vistazo: https://www.linkedin.com/learning/certificates/21e6840c1b5f68a7c3c091279b35e52e6fde066135b0e51fec18054bfe0b4b80?trk=share_certificate #kanban.",
      "visibility": "public_ai" as const,
      "display_order": 7
    },
    {
      "slug": "project-management-institute-fundamentos-de-la-gestion-del-tiempo",
      "name": "Fundamentos de la gestión del tiempo",
      "issuer": "Project Management Institute",
      "issue_date": "2026-03-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/5f7b7e7d5b2ad9724296d5f379094c6b92d1cdf61bdf3fc465a248a5d5fa8b67/",
      "skills": [
        "Gestión del tiempo"
      ],
      "description": "¡Acabo de terminar el curso «Fundamentos de la gestión del tiempo» de Francisco Rabano! Échale un vistazo: https://www.linkedin.com/learning/certificates/5f7b7e7d5b2ad9724296d5f379094c6b92d1cdf61bdf3fc465a248a5d5fa8b67?trk=share_certificate #gestióndeltiempo.",
      "visibility": "public_ai" as const,
      "display_order": 8
    },
    {
      "slug": "linkedin-microsoft-entra-id-identidad-autenticacion-y-autorizacion-en-azure",
      "name": "Microsoft Entra ID: Identidad, autenticación y autorización en Azure",
      "issuer": "LinkedIn",
      "issue_date": "2026-02-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/cbe2046f61bb62ca46c269266a1e9eb4889318bf92f90528b0415ed907cf1951/",
      "skills": [],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 9
    },
    {
      "slug": "linkedin-microsoft-365-para-administradores-monitorizacion-y-solucion-de-problem",
      "name": "Microsoft 365 para administradores: Monitorización y solución de problemas",
      "issuer": "LinkedIn",
      "issue_date": "2026-02-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/667b788046db8322ba4052bee6e4b2d60a3fd1f579c162d530fc9f65ad039b34/",
      "skills": [],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 10
    },
    {
      "slug": "linkedin-windows-11-para-profesionales-it-administracion-local",
      "name": "Windows 11 para profesionales IT: Administración local",
      "issuer": "LinkedIn",
      "issue_date": "2026-01-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/abfe44eb9d8798e11f1a8486307470d7e46baf0ae43d70646819a8464dcf6ec7/",
      "skills": [
        "Windows",
        "Windows 11"
      ],
      "description": "«¡He acabado el curso Windows 11 para profesionales IT: Administración local» de 📎Octavio Rodríguez«. Échale un vistazo: https://www.linkedin.com/learning/certificates/abfe44eb9d8798e11f1a8486307470d7e46baf0ae43d70646819a8464dcf6ec7 #windows11 #windows»",
      "visibility": "public_ai" as const,
      "display_order": 11
    },
    {
      "slug": "linkedin-gestion-de-la-nube-con-microsoft-intune",
      "name": "Gestión de la nube con Microsoft Intune",
      "issuer": "LinkedIn",
      "issue_date": "2026-01-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/9a50b9452f43468dab95ee5d8bd00297d560a20c9cd814e1d0b1e2d12d25c453/",
      "skills": [
        "Microsoft Intune",
        "Gestión en la nube"
      ],
      "description": "¡He acabado el curso «Gestión de la nube con Microsoft Intune»! Échale un vistazo: https://www.linkedin.com/learning/certificates/9a50b9452f43468dab95ee5d8bd00297d560a20c9cd814e1d0b1e2d12d25c453 #microsoftintune #gestiónenlanube",
      "visibility": "public_ai" as const,
      "display_order": 12
    },
    {
      "slug": "linkedin-soporte-it-para-una-plantilla-hibrida",
      "name": "Soporte IT para una plantilla híbrida",
      "issuer": "LinkedIn",
      "issue_date": "2026-01-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/e138b0e1b185449f58c528ec6f2566482e2b3e0258040aa3d12cf2e4564b821b/",
      "skills": [
        "Gestión de personal a distancia"
      ],
      "description": "«¡He acabado el curso Soporte IT para una plantilla híbrida» de Professor Robert McMillen, MBA, MCT«. Échale un vistazo: https://www.linkedin.com/learning/certificates/e138b0e1b185449f58c528ec6f2566482e2b3e0258040aa3d12cf2e4564b821b #gestióndepersonaladistancia #soportetécnico»",
      "visibility": "public_ai" as const,
      "display_order": 13
    },
    {
      "slug": "linkedin-soporte-it-trucos",
      "name": "Soporte IT: Trucos",
      "issuer": "LinkedIn",
      "issue_date": "2026-01-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/8bb8d8de97c936158d814e8a70ebc649595bf04a944574782e643892b0364e35/",
      "skills": [
        "Soporte técnico"
      ],
      "description": "¡He acabado el curso «Soporte IT: Trucos»! Échale un vistazo: https://www.linkedin.com/learning/certificates/8bb8d8de97c936158d814e8a70ebc649595bf04a944574782e643892b0364e35 #soportetécnico",
      "visibility": "public_ai" as const,
      "display_order": 14
    },
    {
      "slug": "linkedin-windows-server-active-directory",
      "name": "Windows Server: Active Directory",
      "issuer": "LinkedIn",
      "issue_date": "2026-01-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/e44ac6a903010e8e10a8839a84d3f5beee882742cde73840ebeef70941740fe0/",
      "skills": [
        "Active Directory",
        "Windows Server"
      ],
      "description": "¡He acabado el curso «Windows Server: Active Directory»! Échale un vistazo: https://www.linkedin.com/learning/certificates/e44ac6a903010e8e10a8839a84d3f5beee882742cde73840ebeef70941740fe0 #directorioactivo #windowsserver",
      "visibility": "public_ai" as const,
      "display_order": 15
    },
    {
      "slug": "microsoft-fundamentos-profesionales-en-ciberseguridad-por-microsoft-y-linkedin",
      "name": "Fundamentos profesionales en ciberseguridad, por Microsoft y LinkedIn",
      "issuer": "Microsoft",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/7cb34bfe22388d596a0f4bfc562954c6694ef221a16880f1ff861be9f81c6c3c/",
      "skills": [
        "Gestión de amenazas y vulnerabilidades"
      ],
      "description": "¡He acabado el curso «Fundamentos profesionales en ciberseguridad, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/7cb34bfe22388d596a0f4bfc562954c6694ef221a16880f1ff861be9f81c6c3c",
      "visibility": "public_ai" as const,
      "display_order": 16
    },
    {
      "slug": "microsoft-microsoft-copilot-para-productividad-por-microsoft-y-linkedin",
      "name": "Microsoft Copilot para productividad, por Microsoft y LinkedIn",
      "issuer": "Microsoft",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/9acedeb58522269c8fe8b55b5f365d441e16cdad64f66e4ac914b25f33668e3f/",
      "skills": [
        "Herramientas de IA generativa",
        "IA para negocios"
      ],
      "description": "¡He acabado el curso «Microsoft Copilot para productividad, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/9acedeb58522269c8fe8b55b5f365d441e16cdad64f66e4ac914b25f33668e3f",
      "visibility": "public_ai" as const,
      "display_order": 17
    },
    {
      "slug": "project-management-institute-usa-copilot-ai-para-acceder-a-informacion-segura-de",
      "name": "Usa Copilot AI para acceder a información segura de tu organización",
      "issuer": "Project Management Institute",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/b0c77b7f25edbf850646701d043e321a580ee784bf98b72efd2397593b50d653/?trk=share_certificate",
      "skills": [
        "Seguridad de los datos",
        "IA para negocios"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 18
    },
    {
      "slug": "linkedin-outlook-y-copilot-maximiza-la-eficiencia-de-tu-jornada-laboral",
      "name": "Outlook y Copilot: Maximiza la eficiencia de tu jornada laboral",
      "issuer": "LinkedIn",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/745c225942a351af2a1d257f45f0928145b3ac6915f1f8c23542b745ed15009f/?trk=share_certificate",
      "skills": [
        "Microsoft Outlook",
        "Herramientas de IA generativa"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 19
    },
    {
      "slug": "linkedin-word-y-copilot-crea-y-perfecciona-documentos-con-ia",
      "name": "Word y Copilot: Crea y perfecciona documentos con IA",
      "issuer": "LinkedIn",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/16dba3a54da6626f0dc05ca5b3657a54fbfd9ee4b4b0682b93e7549215092de3/?trk=share_certificate",
      "skills": [
        "Herramientas de IA generativa",
        "Microsoft Copilot"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 20
    },
    {
      "slug": "linkedin-excel-y-copilot-analisis-de-datos-asistido-por-ia",
      "name": "Excel y Copilot: Análisis de datos asistido por IA",
      "issuer": "LinkedIn",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/6b8bb4159428063a2ab9bf97702d80bd7a8e202726cc0f4af100ad43c03fc7db/?trk=share_certificate",
      "skills": [
        "Análisis de datos",
        "IA para negocios"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 21
    },
    {
      "slug": "linkedin-copilot-en-powerpoint-crea-presentaciones-impactantes-con-inteligencia-",
      "name": "Copilot en PowerPoint: crea presentaciones impactantes con inteligencia artificial",
      "issuer": "LinkedIn",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/f5e141a7790ae8d1d86f619a59977f0a93256d7703206542c6ba00fde2211db5/?trk=share_certificate",
      "skills": [
        "Microsoft PowerPoint",
        "IA para negocios"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 22
    },
    {
      "slug": "project-management-institute-teams-y-copilot-colaboracion-potenciada-por-ia",
      "name": "Teams y Copilot: Colaboración potenciada por IA",
      "issuer": "Project Management Institute",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/38923ce742f3c2981ea93ce1d7e9c22ae4e7f27c309c4fc9102f47098f6158cb/?trk=share_certificate",
      "skills": [
        "Microsoft Teams",
        "IA para negocios"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 23
    },
    {
      "slug": "project-management-institute-copilot-para-microsoft-365-el-arte-de-escribir-prom",
      "name": "Copilot para Microsoft 365: El arte de escribir prompts",
      "issuer": "Project Management Institute",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/47bab0bbd95ea2cfff5ebb7dfa18155a1df6b987cdd605789f4fed4c873951db/?trk=share_certificate",
      "skills": [
        "IA para negocios",
        "Microsoft Copilot"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 24
    },
    {
      "slug": "linkedin-aprende-microsoft-365-copilot",
      "name": "Aprende Microsoft 365 Copilot",
      "issuer": "LinkedIn",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/a09cd4e11bac09e9b25200f47183afa54550739264886982b9afe1456f7d7647/?trk=share_certificate",
      "skills": [
        "Herramientas de IA generativa",
        "Microsoft Copilot"
      ],
      "description": "¡He acabado el curso «Aprende Microsoft 365 Copilot»! Échale un vistazo: https://www.linkedin.com/learning/certificates/a09cd4e11bac09e9b25200f47183afa54550739264886982b9afe1456f7d7647 #microsoftcopilot #microsoft365 #inteligenciaartificial #herramientasdeiagenerativa",
      "visibility": "public_ai" as const,
      "display_order": 25
    },
    {
      "slug": "linkedin-microsoft-copilot-para-seguridad",
      "name": "Microsoft Copilot para Seguridad",
      "issuer": "LinkedIn",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/3233f5deb8ab539fcad39a383e5e5f5976abbd4f35ceb3f048bda7ccae11b749/?trk=share_certificate",
      "skills": [
        "Microsoft Copilot",
        "Ciberseguridad"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 26
    },
    {
      "slug": "project-management-institute-aprende-analisis-de-datos-fundamentos",
      "name": "Aprende análisis de datos: fundamentos",
      "issuer": "Project Management Institute",
      "issue_date": "2024-07-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/9ccb7fb8085d8590d99a45544ca0fc4c4a6f7380b49af18ff62e0a57979e0504/?trk=share_certificate",
      "skills": [
        "Análisis de datos",
        "Analítica de datos"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 27
    },
    {
      "slug": "linkedin-aprende-data-science-conceptos-basicos",
      "name": "Aprende data science: Conceptos básicos",
      "issuer": "LinkedIn",
      "issue_date": "2024-07-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/eae449e702311a9074fe5b8a9795092b80b2b9ed6c8453efd0fcb5adacc53f60/?trk=share_certificate",
      "skills": [],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 28
    },
    {
      "slug": "project-management-institute-aprende-analisis-de-datos-ampliacion-y-aplicacion-d",
      "name": "Aprende análisis de datos: Ampliación y aplicación de los conocimientos básicos",
      "issuer": "Project Management Institute",
      "issue_date": "2024-07-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/3503230742d4bfffe56a63407239e7174146949fea77074afdb695ac734e1b7e/?trk=share_certificate",
      "skills": [
        "Análisis de datos",
        "Analítica de datos"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 29
    },
    {
      "slug": "linkedin-aprende-data-science-cuenta-historias-con-los-datos",
      "name": "Aprende data science: Cuenta historias con los datos",
      "issuer": "LinkedIn",
      "issue_date": "2024-07-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/b9306a0f6b41c402e3427ef651faaefda3f09c9a362cdec0f95af4340c91619c/?trk=share_certificate",
      "skills": [
        "Narración de datos"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 30
    },
    {
      "slug": "linkedin-introduccion-a-las-habilidades-profesionales-en-analisis-de-datos",
      "name": "Introducción a las habilidades profesionales en análisis de datos",
      "issuer": "LinkedIn",
      "issue_date": "2024-07-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/cca395f0fef358dcd12fd8587b45ea5f8e239f80b620356987fd284923d5e3e9/?trk=share_certificate",
      "skills": [
        "Análisis de datos",
        "Analítica de datos"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 31
    },
    {
      "slug": "project-management-institute-fundamentos-de-ciberseguridad",
      "name": "Fundamentos de ciberseguridad",
      "issuer": "Project Management Institute",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/a94e761dbbb38218702ec766a3f08eda1ac9a5bcb5c10503f2c780431fedca07/?trk=share_certificate",
      "skills": [
        "Ciberseguridad"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 32
    },
    {
      "slug": "project-management-institute-panoramica-de-amenazas-a-la-ciberseguridad",
      "name": "Panorámica de amenazas a la ciberseguridad",
      "issuer": "Project Management Institute",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/ef84f166972f8e7102ed6df6e77a3a02a7dc18842ae00648149d758e79d6d416/?trk=share_certificate",
      "skills": [
        "Gestión de riesgos de TI",
        "Ciberseguridad"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 33
    },
    {
      "slug": "project-management-institute-concienciacion-en-ciberseguridad-terminologia-de-ci",
      "name": "Concienciación en ciberseguridad: Terminología de ciberseguridad",
      "issuer": "Project Management Institute",
      "issue_date": "2025-05-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/af8bc81451a8605dc30f298fb8da1248969eba8a71acfe652370f76ea852e2ba/?trk=share_certificate",
      "skills": [
        "Sensibilización sobre la seguridad de la información",
        "Ciberseguridad"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 34
    },
    {
      "slug": "microsoft-fundamentos-profesionales-del-analisis-de-datos-por-microsoft-y-linked",
      "name": "Fundamentos profesionales del análisis de datos, por Microsoft y LinkedIn",
      "issuer": "Microsoft",
      "issue_date": "2024-07-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/218ea3dba98022586381ae2fc5d4d8173893d8dc00143113e0ea42b488205db8/",
      "skills": [
        "Análisis de datos",
        "Visualización de datos"
      ],
      "description": "¡He acabado el curso «Fundamentos profesionales del análisis de datos, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/218ea3dba98022586381ae2fc5d4d8173893d8dc00143113e0ea42b488205db8",
      "visibility": "public_ai" as const,
      "display_order": 35
    },
    {
      "slug": "cisco-networking-academy-networking-essentials",
      "name": "Networking Essentials",
      "issuer": "Cisco Networking Academy",
      "issue_date": "2022-02-01",
      "expiration_date": null,
      "credential_id": "RODRIGO ALONSOCHAVARRY ORTIZ A-NE-PP29-202120-certificate.pdf",
      "credential_url": "",
      "skills": [
        "Networking Essentials",
        "Networking"
      ],
      "description": "Por haber finalizado el curso Networking Essentials de Cisco Networking Academy®",
      "visibility": "public_ai" as const,
      "display_order": 36
    },
    {
      "slug": "cisco-networking-academy-introduccion-a-la-seguridad-cibernetica",
      "name": "Introducción a la Seguridad Cibernética",
      "issuer": "Cisco Networking Academy",
      "issue_date": "2021-11-01",
      "expiration_date": null,
      "credential_id": "RODRIGO ALONSOCHAVARRY ORTIZ A-CS-PP29-202120-certificate.pdf",
      "credential_url": "",
      "skills": [
        "Seguridad Cibernética",
        "Ciberseguridad"
      ],
      "description": "Por haber completado el curso de Introducción a la Seguridad Cibernética de Cisco Networking Academy®",
      "visibility": "public_ai" as const,
      "display_order": 37
    },
    {
      "slug": "cisco-networking-academy-entrepreneurship",
      "name": "Entrepreneurship",
      "issuer": "Cisco Networking Academy",
      "issue_date": "2021-11-01",
      "expiration_date": null,
      "credential_id": "RODRIGO ALONSOCHAVARRY ORTIZ A-EMP-PP29-202120-certificate.pdf",
      "credential_url": "",
      "skills": [
        "Emprendimiento"
      ],
      "description": "Por completar el curso Entrepreneurship del Cisco Networking Academy®.",
      "visibility": "public_ai" as const,
      "display_order": 38
    },
    {
      "slug": "cisco-networking-academy-introduccion-a-iot",
      "name": "Introducción a IoT",
      "issuer": "Cisco Networking Academy",
      "issue_date": "2021-10-01",
      "expiration_date": null,
      "credential_id": "RODRIGO ALONSOCHAVARRY ORTIZ A-IOT-PP29-202120-certificate.pdf",
      "credential_url": "",
      "skills": [
        "IoT"
      ],
      "description": "Por haber finalizado el curso Cisco Networking Academy® Introduction to IoT (Introducción a IoT de Cisco Networking Academy®)",
      "visibility": "public_ai" as const,
      "display_order": 39
    },
    {
      "slug": "cisco-networking-academy-get-connected",
      "name": "Get Connected",
      "issuer": "Cisco Networking Academy",
      "issue_date": "2021-10-01",
      "expiration_date": null,
      "credential_id": "RODRIGO ALONSOCHAVARRY ORTIZ A-GC-PP29-202120-certificate.pdf",
      "credential_url": "",
      "skills": [
        "Get Connected"
      ],
      "description": "Por completar el curso Get Connected del programa Cisco Networking Academy®",
      "visibility": "public_ai" as const,
      "display_order": 40
    },
    {
      "slug": "netzun-crea-tu-sitio-web-facilmente-con-wordpress",
      "name": "Crea tu sitio web fácilmente con Wordpress",
      "issuer": "Netzun",
      "issue_date": "2024-04-01",
      "expiration_date": null,
      "credential_id": "0D25C5F4",
      "credential_url": "https://plus-api.netzun.com/api/v1/certificate/new-viewer/0D25C5F4/",
      "skills": [],
      "description": "Este documento certifica que el usuario Rodrigo Chavarry ha completado 3 horas y 45 minutos del curso de Crea tu sitio web fácilmente con Wordpress dentro de Netzun de manera online el 02 de Abril del 2024",
      "visibility": "public_ai" as const,
      "display_order": 41
    },
    {
      "slug": "linkedin-fundamentos-de-la-programacion-mas-alla-de-lo-basico",
      "name": "Fundamentos de la programación: Más allá de lo básico",
      "issuer": "LinkedIn",
      "issue_date": "2024-06-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/eb9ffeb904899c0a15e74c6ddbfb729bbb67f6daa78d4b304de9ccaf0a1bb1bb/",
      "skills": [
        "Lenguajes de programación",
        "Python"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 42
    },
    {
      "slug": "microsoft-fundamentos-profesionales-del-desarrollo-de-software-por-microsoft-y-l",
      "name": "Fundamentos profesionales del desarrollo de software, por Microsoft y LinkedIn",
      "issuer": "Microsoft",
      "issue_date": "2023-04-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/594738617a7332229866b04eb8207bfd56299fe0e04e73e22983135ef1f4a8a7/",
      "skills": [
        "Fundamentos de programación",
        "Seguridad Cibernética"
      ],
      "description": "¡He acabado el curso «Fundamentos profesionales del desarrollo de software, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/594738617a7332229866b04eb8207bfd56299fe0e04e73e22983135ef1f4a8a7",
      "visibility": "public_ai" as const,
      "display_order": 43
    },
    {
      "slug": "linkedin-introduccion-a-las-habilidades-profesionales-en-el-desarrollo-de-softwa",
      "name": "Introducción a las habilidades profesionales en el desarrollo de software",
      "issuer": "LinkedIn",
      "issue_date": "2023-03-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/33ef11f0325e727184378ed7d2d8a6bee1e632a52005b4e2a12c9cbf25453c2a/",
      "skills": [
        "Fundamentos de programación",
        "Seguridad Cibernética"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 44
    },
    {
      "slug": "linkedin-fundamentos-esenciales-de-la-programacion",
      "name": "Fundamentos esenciales de la programación",
      "issuer": "LinkedIn",
      "issue_date": "2023-04-01",
      "expiration_date": null,
      "credential_id": "",
      "credential_url": "https://www.linkedin.com/learning/certificates/3ce1b1441492e0a9a6eaf16d81ed2987efb7d2f758041b1b6fdc722f09fd0dc6/",
      "skills": [
        "Fundamentos de programación",
        "Seguridad Cibernética"
      ],
      "description": "",
      "visibility": "public_ai" as const,
      "display_order": 45
    }
  ],
  "skills": [
    {
      "slug": "azure-virtual-desktop",
      "name": "Azure Virtual Desktop (AVD)",
      "category": "cloud_infra",
      "proficiency_level": "Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Administración de escritorios virtuales para +1,500 usuarios en MiBanco (Stefanini LATAM).",
      "visibility": "public_ai" as const,
      "display_order": 1
    },
    {
      "slug": "vmware-vsphere",
      "name": "VMware vSphere",
      "category": "cloud_infra",
      "proficiency_level": "Intermedio-Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Mantenimiento de entornos de virtualización corporativa para entorno bancario.",
      "visibility": "public_ai" as const,
      "display_order": 2
    },
    {
      "slug": "microsoft-azure-az900",
      "name": "Microsoft Azure (AVD, Entra ID & Azure AI)",
      "category": "cloud_infra",
      "proficiency_level": "Intermedio",
      "years_of_experience": 1.5,
      "context_notes": "Administración en Azure Virtual Desktop (AVD), identidad en Entra ID y cursos certificados en Workloads/ML en Azure.",
      "visibility": "public_ai" as const,
      "display_order": 3
    },
    {
      "slug": "active-directory-entra-id",
      "name": "Active Directory & Microsoft Entra ID",
      "category": "cybersecurity_iam",
      "proficiency_level": "Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "ADUC, GPO, unidades organizativas, identidad, autenticación/autorización en Azure y controles Zero Trust.",
      "visibility": "public_ai" as const,
      "display_order": 4
    },
    {
      "slug": "microsoft-intune-sccm",
      "name": "Microsoft Intune & SCCM",
      "category": "endpoints_itsm",
      "proficiency_level": "Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Enrolamiento masivo (700 laptops), despliegue de software, parches de seguridad y gestión cloud MDM.",
      "visibility": "public_ai" as const,
      "display_order": 5
    },
    {
      "slug": "bitlocker-borrado-seguro",
      "name": "BitLocker & Borrado Seguro",
      "category": "cybersecurity_iam",
      "proficiency_level": "Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Cifrado de endpoints y sanitización de 300 equipos obsoletos en Pacífico Seguros.",
      "visibility": "public_ai" as const,
      "display_order": 6
    },
    {
      "slug": "vpn-cisco-globalprotect",
      "name": "Cisco Secure Client & GlobalProtect VPN",
      "category": "cybersecurity_iam",
      "proficiency_level": "Intermedio-Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Mantenimiento y soporte de acceso remoto seguro en entornos bancarios.",
      "visibility": "public_ai" as const,
      "display_order": 7
    },
    {
      "slug": "itsm-jira-ivanti",
      "name": "ITSM (Jira Service Desk, Ivanti, SLA N1/N2)",
      "category": "endpoints_itsm",
      "proficiency_level": "Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Gestión de 7-12 casos diarios con 90%-92% de resolución efectiva y cumplimiento de SLA.",
      "visibility": "public_ai" as const,
      "display_order": 8
    },
    {
      "slug": "powershell-batch",
      "name": "PowerShell & Batch (.bat/.cmd)",
      "category": "automation_dev",
      "proficiency_level": "Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Automatización de consultas masivas de dominio y diagnóstico, reduciendo tiempos operativos en 35%.",
      "visibility": "public_ai" as const,
      "display_order": 9
    },
    {
      "slug": "python",
      "name": "Python",
      "category": "automation_dev",
      "proficiency_level": "Intermedio",
      "years_of_experience": 2,
      "context_notes": "Scripting de automatización operativa y fundamentos de programación.",
      "visibility": "public_ai" as const,
      "display_order": 10
    },
    {
      "slug": "nextjs-react-typescript",
      "name": "TypeScript, JavaScript, React, Next.js & Node.js",
      "category": "automation_dev",
      "proficiency_level": "Avanzado",
      "years_of_experience": 3,
      "context_notes": "Desarrollo full-stack de sistemas web comerciales, institucionales y portafolio personal.",
      "visibility": "public_ai" as const,
      "display_order": 11
    },
    {
      "slug": "java-sdlc",
      "name": "Java & Metodologías Ágiles (SDLC / Kanban)",
      "category": "automation_dev",
      "proficiency_level": "Intermedio",
      "years_of_experience": 2,
      "context_notes": "Formación práctica en SENATI (proyectos reales) y certificación PMI en Kanban.",
      "visibility": "public_ai" as const,
      "display_order": 12
    },
    {
      "slug": "sql-supabase-prisma",
      "name": "SQL, Supabase & Prisma",
      "category": "automation_dev",
      "proficiency_level": "Avanzado",
      "years_of_experience": 2.5,
      "context_notes": "Modelado relacional, consultas SQL, APIs REST y almacenamiento cloud (Cloudflare R2).",
      "visibility": "public_ai" as const,
      "display_order": 13
    },
    {
      "slug": "pos-facturacion-sunat",
      "name": "Sistemas POS, Código de Barras & Facturación SUNAT",
      "category": "pos_commercial",
      "proficiency_level": "Avanzado",
      "years_of_experience": 1.5,
      "context_notes": "Implementación integral en Octa Inversiones (Nubefact API, stock en tiempo real, caja).",
      "visibility": "public_ai" as const,
      "display_order": 14
    },
    {
      "slug": "excel-analisis-datos",
      "name": "Excel Avanzado (VBA/Dashboards) & Análisis de Datos",
      "category": "endpoints_itsm",
      "proficiency_level": "Avanzado",
      "years_of_experience": 2.5,
      "context_notes": "Dashboard para control de 500 equipos en Pacífico, inventario patrimonial en EsSalud y ruta Microsoft/PMI de Análisis de Datos.",
      "visibility": "public_ai" as const,
      "display_order": 15
    },
    {
      "slug": "gestion-patrimonial-auditoria",
      "name": "Gestión Patrimonial, Control de Activos & Auditoría",
      "category": "endpoints_itsm",
      "proficiency_level": "Intermedio-Avanzado",
      "years_of_experience": 0.5,
      "context_notes": "Conciliación física/documental, consolidación institucional y reportes de auditoría en EsSalud.",
      "visibility": "public_ai" as const,
      "display_order": 16
    },
    {
      "slug": "crm-atencion-cliente-capacitacion",
      "name": "CRM, Escalamiento, Capacitación & Documentación",
      "category": "soft_skills",
      "proficiency_level": "Avanzado",
      "years_of_experience": 3,
      "context_notes": "Cartera IziPay (BIO), inducción a +200 colaboradores en BBVA, 95% satisfacción en iSupport y certificación Escalation Specialist.",
      "visibility": "public_ai" as const,
      "display_order": 17
    }
  ],
  "entries": [
    {
      "slug": "perfil-multidisciplinario-3-enfoques",
      "title": "Perfil profesional multidisciplinario (3 especializaciones)",
      "entry_type": "bio_note" as const,
      "content_markdown": "Rodrigo combina tres líneas de especialización complementarias según el contexto:\n\n1. **Especialista en Infraestructura TI, Cloud & Ciberseguridad:** Gestión de entornos híbridos, virtualización (Azure Virtual Desktop, VMware vSphere), IAM (Active Directory, Entra ID, Zero Trust), gestión centralizada de endpoints (Intune, SCCM) y automatización (PowerShell, Python).\n2. **Technical Support L2 (Entornos Corporativos):** Resolución de incidencias N2 bajo marcos ITSM (Jira, Ivanti), cumplimiento de SLA (90%–92%, 7–12 casos diarios), soporte VPN (Cisco Secure Client, GlobalProtect) y BitLocker.\n3. **Técnico de Soporte e Implementación de Sistemas & Desarrollo:** Despliegue masivo de estaciones de trabajo y periféricos, implementación de sistemas Punto de Venta (POS) con lectores de códigos de barras y facturación electrónica SUNAT, capacitación de usuarios y desarrollo web con Next.js/React/Supabase.",
      "tags": [
        "identidad",
        "especializaciones",
        "infraestructura",
        "soporte-n2",
        "implementacion"
      ],
      "visibility": "public_ai" as const,
      "display_order": 1
    },
    {
      "slug": "proyecto-octa-inversiones-pos",
      "title": "Proyecto Clave: Octa Inversiones — Sistema Comercial, POS & Facturación SUNAT",
      "entry_type": "project_context" as const,
      "content_markdown": "**Descripción:** Sistema web integral de gestión comercial, ventas en mostrador (POS), control de inventarios en tiempo real y facturación electrónica SUNAT.\n\n**Rol de Rodrigo:** Diseño técnico, desarrollo full-stack e implementación operativa.\n- Implementó módulo de Punto de Venta (POS) rápido compatible con escáneres de código de barras.\n- Integró emisión de comprobantes electrónicos SUNAT vía **Nubefact API** y gestión de roles de usuario.\n- Capacitó a operadores comerciales en flujo de ventas, apertura/cierre de caja, administración de productos y contingencias operativas.\n\n**Stack:** Next.js, React, Supabase, Nubefact API, lectores de código de barras.",
      "tags": [
        "octa-inversiones",
        "pos",
        "sunat",
        "nubefact",
        "nextjs",
        "supabase"
      ],
      "visibility": "public_ai" as const,
      "display_order": 2
    },
    {
      "slug": "proyecto-codigo-1032-cloud",
      "title": "Proyecto Clave: Código 10.32 — Plataforma Web Institucional & Nube",
      "entry_type": "project_context" as const,
      "content_markdown": "**Descripción:** Plataforma web institucional con módulos interactivos 360° y almacenamiento distribuido en la nube.\n\n**Aporte clave:** Implementación de módulos visuales interactivos 360° y arquitectura de almacenamiento de medios con **Cloudflare R2**.",
      "tags": [
        "codigo-1032",
        "cloudflare-r2",
        "web",
        "cloud"
      ],
      "visibility": "public_ai" as const,
      "display_order": 3
    },
    {
      "slug": "star-automatizacion-mibanco",
      "title": "Caso STAR: Reducción del 35% en tiempos de diagnóstico en MiBanco",
      "entry_type": "story_star" as const,
      "content_markdown": "- **Situación:** En la operación de soporte N2 para MiBanco (Stefanini LATAM, Surquillo) con más de 1,500 usuarios en Azure Virtual Desktop/VMware y 1,000 endpoints (7 a 12 casos diarios a nivel nacional), las consultas de dominio y diagnósticos rutinarios consumían tiempo operativo crítico.\n- **Tarea:** Optimizar los tiempos de atención y mantener un cumplimiento estricto de SLA.\n- **Acción:** Desarrolló scripts personalizados en PowerShell y Batch para automatizar tareas repetitivas y consultas masivas en Active Directory y Entra ID, integrados al flujo ITSM en Jira e Ivanti.\n- **Resultado:** Redujo en un **35%** el tiempo de diagnóstico operativo y alcanzó entre **90% y 92%** de resolución efectiva en primer contacto / cumplimiento de SLA.",
      "tags": [
        "star",
        "mibanco",
        "stefanini",
        "powershell",
        "avd",
        "sla"
      ],
      "visibility": "public_ai" as const,
      "display_order": 4
    },
    {
      "slug": "star-despliegue-masivo-pacifico",
      "title": "Caso STAR: Despliegue de 700 laptops y control de 500 equipos en Pacífico Seguros",
      "entry_type": "story_star" as const,
      "content_markdown": "- **Situación:** Proyecto de renovación tecnológica masiva en Pacífico Seguros (vía S&R Soluciones T.I, San Isidro) con plazos ajustados y estrictas políticas de seguridad.\n- **Tarea:** Desplegar 700 laptops corporativas con Windows 11 Enterprise en 30 días, controlar 500 equipos devueltos y asegurar 300 equipos obsoletos.\n- **Acción:** Ejecutó el enrolamiento masivo en Microsoft Intune (incluyendo accesos, OneDrive y directivas de seguridad), actualizó drivers con HP Image Assistant (HPIA), diseñó un dashboard automatizado en Excel para inventario/actas de 500 equipos y aplicó cifrado BitLocker + borrado seguro a 300 equipos retirados.\n- **Resultado:** Cumplió el despliegue de las **700 laptops en 30 días** y garantizó trazabilidad total de inventario y cumplimiento de ciberseguridad.",
      "tags": [
        "star",
        "pacifico-seguros",
        "intune",
        "windows-11",
        "bitlocker",
        "hpia",
        "onedrive"
      ],
      "visibility": "public_ai" as const,
      "display_order": 5
    },
    {
      "slug": "star-habilitacion-bbva",
      "title": "Caso STAR: Habilitación de +200 puestos en BBVA en menos de 20 min por usuario",
      "entry_type": "story_star" as const,
      "content_markdown": "- **Situación:** Incorporación masiva de colaboradores en sede bancaria corporativa de BBVA (San Isidro) que requerían operatividad inmediata.\n- **Tarea:** Montar puestos de trabajo, gestionar entrega/disponibilidad de equipos, configurar accesos de dominio e inducir a los usuarios.\n- **Acción:** Realizó montaje físico, validación de conectividad, credenciales AD y capacitación directa a usuarios finales, coordinando escalamientos complejos con infraestructura.\n- **Resultado:** Habilitó operativamente **+200 puestos de trabajo** resolviendo incidencias en **menos de 20 minutos promedio** por usuario.",
      "tags": [
        "star",
        "bbva",
        "onboarding",
        "active-directory",
        "on-site"
      ],
      "visibility": "public_ai" as const,
      "display_order": 6
    },
    {
      "slug": "faq-sectores-experiencia",
      "title": "FAQ: Sectores e industrias en los que ha trabajado Rodrigo",
      "entry_type": "faq" as const,
      "content_markdown": "Rodrigo cuenta con experiencia comprobada en:\n- **Sector Bancario:** MiBanco (vía Stefanini LATAM) y BBVA (vía S&R Soluciones T.I).\n- **Sector Asegurador:** Pacífico Seguros (vía S&R Soluciones T.I).\n- **Sector Salud Público:** EsSalud (Gestión Patrimonial e Inventario de Bienes).\n- **Servicios Técnicos Especializados (Apple):** iSupport (más de 150 equipos iPhone/iPad/iMac con 95% de satisfacción).\n- **Fintech / Medios de Pago & Atención Comercial:** Cartera IziPay (vía BIO Business Intelligence Outsourcing).\n- **Comercio / Retail & Soluciones Web:** Octa Inversiones (POS y facturación SUNAT) y Código 10.32.",
      "tags": [
        "faq",
        "sectores",
        "banca",
        "seguros",
        "salud",
        "fintech",
        "retail"
      ],
      "visibility": "public_ai" as const,
      "display_order": 7
    }
  ],
  "documents": [
    {
      "slug": "cv-especialista-infraestructura-ti",
      "title": "CV - Especialista en Infraestructura TI",
      "doc_type": "cv" as const,
      "storage_path": "",
      "extracted_text": "Versión de CV enfocada en Infraestructura TI, Cloud (Azure AVD, VMware, AZ-900), Ciberseguridad (Zero Trust, BitLocker, IAM, VPN) y Automatización (PowerShell, Python).",
      "visibility": "private" as const
    },
    {
      "slug": "cv-soporte-implementacion-sistemas",
      "title": "CV - Técnico de Soporte e Implementación de Sistemas",
      "doc_type": "cv" as const,
      "storage_path": "",
      "extracted_text": "Versión de CV enfocada en Soporte Técnico N1/N2, Despliegue e Implementación de estaciones de trabajo/periféricos, Sistemas POS/SUNAT (Octa Inversiones) y Capacitación de usuarios.",
      "visibility": "private" as const
    },
    {
      "slug": "cv-technical-support-l2",
      "title": "CV - Technical Support L2",
      "doc_type": "cv" as const,
      "storage_path": "",
      "extracted_text": "Versión de CV enfocada en Technical Support L2, Azure Virtual Desktop, Active Directory & Entra ID, Microsoft Intune & SCCM, ITSM (Jira, Ivanti) y cumplimiento de SLA.",
      "visibility": "private" as const
    },
    {
      "slug": "linkedin-perfil-completo-html",
      "title": "Perfil LinkedIn Exportado (Linkedin.html)",
      "doc_type": "notes" as const,
      "storage_path": "",
      "extracted_text": "Extracción directa de Experiencia (incluyendo EsSalud y BIO/IziPay), Educación (UPC 2025-2028 y SENATI 2021-2024) y 45 Licencias y Certificaciones verificables (Cisco, Microsoft, LinkedIn Learning, PMI, Netzun).",
      "visibility": "private" as const
    }
  ]
}
