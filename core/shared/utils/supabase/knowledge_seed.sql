-- * [SEED] Carga inicial idempotente de la Base de Conocimiento de Rodrigo Chavarry
-- * Fuente: Consolidación de los 3 CVs + Perfil de LinkedIn (Linkedin.html).
-- ! Advertencia: Ejecutar después de aplicar knowledge_schema.sql.

-- 1. Perfil Maestro (Singleton)
INSERT INTO public.personal_profile (
  profile_key, full_name, headline, short_bio, extended_bio, location, email, phone,
  availability_status, values_and_work_style, career_goals, languages, social_links, visibility
)
VALUES (
  'primary',
  'Rodrigo Alonso Chavarry Ortiz Arrieta',
  'Especialista en Infraestructura TI, Soporte Técnico N2 & Desarrollador de Software',
  'Profesional en TI y estudiante de Ingeniería de Sistemas con experiencia en infraestructura cloud, ciberseguridad, soporte técnico N2 en entornos bancarios y aseguradores, gestión patrimonial y desarrollo e implementación de sistemas web y comerciales.',
  'Especialista en Infraestructura TI, Soporte Técnico Nivel 2 (N2) e Implementación de Sistemas con experiencia comprobada en los sectores bancario (MiBanco, BBVA), asegurador (Pacífico Seguros), salud pública (EsSalud), soporte técnico Apple (iSupport), soporte comercial fintech (BIO / IziPay) y desarrollo de soluciones comerciales (Octa Inversiones, Código 10.32). Gestiona entornos híbridos y virtualización en Azure Virtual Desktop (AVD) y VMware vSphere, administración de identidades con Active Directory y Microsoft Entra ID bajo marcos Zero Trust, y gestión centralizada de endpoints con Microsoft Intune y SCCM. Combina la operación bajo metodologías ITSM (Jira, Ivanti, cumplimiento de SLA) con automatización en PowerShell, Batch y Python, así como desarrollo full-stack con TypeScript, Next.js, React, Node.js, Java y Supabase.',
  'Lima, Perú',
  'rodmat0905@gmail.com',
  '+51 982199257',
  'En ejercicio activo (Stefanini LATAM / MiBanco) y cursando Ingeniería de Sistemas en UPC (2025 - 2028)',
  'Enfoque en continuidad operativa del servicio, cumplimiento estricto de SLA bajo metodologías ITSM, seguridad Zero Trust, automatización de tareas repetitivas para optimizar tiempos de diagnóstico, conciliación y trazabilidad documental de activos, elaboración de documentación operativa clara y capacitación accesible a usuarios finales.',
  'Consolidar su carrera en Infraestructura TI, Cloud (Microsoft Azure), Ciberseguridad, Datos/IA aplicada e Ingeniería de Software/Automatización mientras culmina Ingeniería de Sistemas en la UPC.',
  '[{"name":"Español","level":"Nativo"},{"name":"Inglés","level":"Intermedio técnico (lectura de documentación y manuales)"}]'::jsonb,
  '{"linkedin":"https://www.linkedin.com/in/rodrigochavarry/","portfolio":"https://rodmat95.vercel.app","email":"rodmat0905@gmail.com","phone":"+51 982199257"}'::jsonb,
  'public_ai'
)
ON CONFLICT (profile_key) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  headline = EXCLUDED.headline,
  short_bio = EXCLUDED.short_bio,
  extended_bio = EXCLUDED.extended_bio,
  location = EXCLUDED.location,
  email = EXCLUDED.email,
  phone = EXCLUDED.phone,
  availability_status = EXCLUDED.availability_status,
  values_and_work_style = EXCLUDED.values_and_work_style,
  career_goals = EXCLUDED.career_goals,
  languages = EXCLUDED.languages,
  social_links = EXCLUDED.social_links,
  visibility = EXCLUDED.visibility;

-- 2. Experiencia Profesional
INSERT INTO public.work_experiences (
  slug, company, client_company, role, employment_type, modality, location,
  start_date, end_date, is_current, summary, responsibilities, achievements, technologies, visibility, display_order
)
VALUES
  ('stefanini-latam-mibanco-2025', 'Stefanini LATAM', 'MiBanco', 'Soporte Técnico N2 / On-Site - Infraestructura, Cloud & Operaciones', 'Tiempo completo', 'Presencial y Remoto nacional', 'Surquillo, Lima, Perú', '2025-07-01', NULL, TRUE, 'Soporte técnico de Nivel 2 en entorno bancario bajo procesos ITSM (7 a 12 casos diarios a nivel nacional), administración de virtualización/cloud, gestión de identidades y automatización operativa.', ARRAY['Brindar soporte técnico de Nivel 2 presencial y remoto a colaboradores a nivel nacional (7 a 12 casos diarios), gestionando incidencias bajo procesos ITSM mediante Jira e Ivanti.', 'Administrar infraestructura de virtualización y escritorios virtuales en Azure Virtual Desktop (AVD) y VMware para más de 1,500 usuarios.', 'Gestionar cuentas, credenciales, grupos de seguridad y unidades organizativas (OU) en Active Directory (ADUC, GPO) y Microsoft Entra ID bajo controles de acceso Zero Trust.', 'Desplegar paquetes de software, parches de seguridad, optimizaciones de Windows y políticas BitLocker mediante SCCM y Microsoft Intune.', 'Mantener y asegurar soluciones de acceso remoto corporativo mediante Cisco Secure Client y GlobalProtect VPN.', 'Coordinar de forma directa escalamientos de alta complejidad con los equipos de infraestructura y redes.'], ARRAY['Redujo en un 35% el tiempo de diagnóstico operativo mediante scripts personalizados en PowerShell y Batch para automatizar tareas repetitivas y consultas masivas de dominio.', 'Logró entre un 90% y 92% de resolución efectiva en primer contacto y cumplimiento estricto de SLA sobre 1,000 endpoints usando Jira e Ivanti.'], ARRAY['Azure Virtual Desktop', 'VMware vSphere', 'Active Directory', 'Microsoft Entra ID', 'Microsoft Intune', 'SCCM', 'PowerShell', 'Batch', 'BitLocker', 'Cisco Secure Client', 'GlobalProtect VPN', 'Jira Service Desk', 'Ivanti', 'Windows'], 'public_ai', 1),
  ('sr-soluciones-pacifico-seguros-2025', 'S&R Soluciones y Servicios T.I', 'Pacífico Seguros', 'Soporte Técnico N2 - Proyecto de Renovación y Despliegue Tecnológico', 'Tiempo completo / Proyecto', 'Presencial', 'San Isidro, Lima, Perú', '2025-06-01', '2025-07-01', FALSE, 'Despliegue masivo de laptops corporativas con Windows 11 Enterprise, enrolamiento MDM en Microsoft Intune, configuración de OneDrive/HPIA, control automatizado de inventario y borrado seguro en el sector asegurador.', ARRAY['Ejecutar el despliegue masivo, preparación y configuración inicial de laptops corporativas con Windows 11 Enterprise, accesos corporativos y OneDrive.', 'Gestionar el enrolamiento masivo de dispositivos en Microsoft Intune aplicando directivas de seguridad y asignación automatizada de perfiles.', 'Realizar actualización de drivers y firmware mediante HP Image Assistant (HPIA).', 'Ejecutar retiro, cifrado BitLocker y borrado seguro de datos en equipos obsoletos para garantizar la trazabilidad del inventario.', 'Elaborar documentación técnica, actas de entrega y registros necesarios para el seguimiento del proyecto.'], ARRAY['Completó el despliegue y configuración de aproximadamente 700 laptops corporativas con Windows 11 Enterprise en 30 días.', 'Desarrolló una herramienta automatizada en Excel con dashboards para el control exacto del stock de 500 equipos devueltos.', 'Ejecutó el retiro, cifrado BitLocker y borrado seguro de 300 equipos obsoletos cumpliendo políticas de ciberseguridad.'], ARRAY['Windows 11 Enterprise', 'Microsoft Intune', 'OneDrive', 'HP Image Assistant (HPIA)', 'BitLocker', 'Microsoft Excel (Dashboards/VBA)'], 'public_ai', 2),
  ('sr-soluciones-bbva-2025', 'S&R Soluciones y Servicios T.I', 'BBVA', 'Soporte Técnico N2 On-Site - Habilitación Operativa', 'Tiempo completo / Proyecto', 'Presencial', 'San Isidro, Lima, Perú', '2025-05-01', '2025-06-01', FALSE, 'Soporte técnico presencial a colaboradores de nuevo ingreso en sede bancaria corporativa, habilitación operativa de estaciones de trabajo, gestión de entrega de equipos y coordinación de escalamientos.', ARRAY['Realizar montaje y configuración presencial de estaciones de trabajo, monitores, periféricos y aplicaciones corporativas esenciales para nuevos ingresos.', 'Impartir inducción inicial y capacitación directa a usuarios finales sobre herramientas operativas, credenciales corporativas y acceso a sistemas internos.', 'Gestionar la entrega y disponibilidad de equipos asegurando la continuidad operativa.', 'Coordinar escalamientos con áreas de infraestructura y soporte especializado para incidentes complejos.'], ARRAY['Habilitó operativamente más de 200 puestos de trabajo de nuevos colaboradores en sede bancaria corporativa.', 'Resolvió incidencias de conectividad, credenciales de dominio y acceso a aplicaciones en menos de 20 minutos promedio por usuario.'], ARRAY['Windows', 'Active Directory', 'Redes Corporativas', 'Soporte On-Site', 'Periféricos'], 'public_ai', 3),
  ('essalud-digitador-inventario-2025', 'EsSalud', '', 'Digitador para Inventario Patrimonial', 'Contrato temporal', 'Híbrido', 'Jesús María, Lima, Perú', '2025-03-01', '2025-04-01', FALSE, 'Ingreso, validación y consolidación de datos en la plataforma institucional para el proceso de inventario de bienes patrimoniales y generación de reportes de seguimiento.', ARRAY['Realizar el ingreso, validación y consolidación de datos en la plataforma institucional de inventario patrimonial.', 'Colaborar con el equipo de control patrimonial para asegurar la exactitud e integridad de los registros.', 'Contribuir en la generación de reportes de seguimiento utilizados en procesos de control y supervisión.'], ARRAY['Aseguró la consistencia y exactitud de los registros consolidados de bienes patrimoniales en la plataforma institucional.'], ARRAY['Microsoft Excel', 'Plataforma Institucional EsSalud', 'Control de Inventarios'], 'public_ai', 4),
  ('essalud-tecnico-patrimonial-2025', 'EsSalud', '', 'Técnico Administrativo en Gestión Patrimonial', 'Contrato temporal', 'Presencial', 'Jesús María, Lima, Perú', '2025-02-01', '2025-03-01', FALSE, 'Soporte en la gestión y control del inventario de bienes muebles patrimoniales, conciliación física/documental de activos y apoyo a procesos de auditoría interna.', ARRAY['Registrar y actualizar información de bienes muebles patrimoniales en los sistemas institucionales.', 'Coordinar con distintas áreas para la conciliación física y documental de activos.', 'Participar en la elaboración de reportes de control y en el apoyo a procesos de auditoría interna.'], ARRAY['Contribuyó a la conciliación física y documental de activos para respaldar procesos de auditoría interna.'], ARRAY['Gestión Patrimonial', 'Auditoría Interna', 'Reportes de Control'], 'public_ai', 5),
  ('isupport-asistente-tecnico-2024', 'iSupport', '', 'Asistente Técnico de Diagnóstico y Hardware', 'Tiempo completo', 'Presencial', 'Lima Cercado, Lima, Perú', '2024-01-01', '2024-03-01', FALSE, 'Diagnóstico técnico, mantenimiento preventivo y reparación correctiva de hardware y software en dispositivos Apple (iPhone, iPad, iMac, Mac) con pruebas técnicas integrales y atención directa.', ARRAY['Realizar diagnósticos técnicos y reparaciones de hardware y software en dispositivos Apple (iPhone, iPad, iMac, Mac) y equipos corporativos.', 'Ejecutar tareas de mantenimiento preventivo y correctivo verificando el funcionamiento mediante pruebas técnicas integrales posteriores a cada intervención.', 'Brindar atención presencial y asesoría técnica personalizada explicando de forma accesible las soluciones aplicadas.'], ARRAY['Atendió y diagnosticó más de 150 dispositivos Apple y corporativos.', 'Logró un índice del 95% de satisfacción del cliente mediante soporte técnico presencial y personalizado.'], ARRAY['macOS', 'iOS', 'iPadOS', 'Hardware Apple (iPhone, iPad, iMac)', 'Diagnóstico Técnico', 'Atención al Cliente'], 'public_ai', 6),
  ('bio-izipay-soporte-comercial-2021', 'BIO Business Intelligence Outsourcing', 'IziPay', 'Servicio de Soporte Comercial — Atención de Primer Nivel (N1)', 'Jornada parcial', 'Presencial', 'Surco, Lima, Perú', '2021-12-01', '2022-10-01', FALSE, 'Soporte comercial y atención de primer nivel (N1) a la cartera de comercios clientes de IziPay, resolviendo consultas y solicitudes iniciales bajo protocolos establecidos y gestión CRM.', ARRAY['Brindar atención de primer nivel (N1) a la cartera de comercios clientes de IziPay, dando la bienvenida bajo el speech y protocolos establecidos.', 'Responder y gestionar solicitudes y consultas iniciales de los comercios apoyándose en herramientas de gestión de relaciones con clientes (CRM).', 'Identificar las necesidades de cada comercio para ofrecer soluciones personalizadas y adicionales de forma efectiva.', 'Asegurar la satisfacción del cliente y la atención oportuna en el primer contacto.'], ARRAY['Sostuvo la atención de primer nivel y soporte comercial de forma continua durante 11 meses sobre la cartera asignada de comercios clientes de IziPay.'], ARRAY['Soporte N1 / Primer Contacto', 'CRM', 'Soporte Comercial', 'Atención al Cliente', 'Cartera IziPay'], 'public_ai', 7)
ON CONFLICT (slug) DO UPDATE SET
  company = EXCLUDED.company,
  client_company = EXCLUDED.client_company,
  role = EXCLUDED.role,
  employment_type = EXCLUDED.employment_type,
  modality = EXCLUDED.modality,
  location = EXCLUDED.location,
  start_date = EXCLUDED.start_date,
  end_date = EXCLUDED.end_date,
  is_current = EXCLUDED.is_current,
  summary = EXCLUDED.summary,
  responsibilities = EXCLUDED.responsibilities,
  achievements = EXCLUDED.achievements,
  technologies = EXCLUDED.technologies,
  visibility = EXCLUDED.visibility,
  display_order = EXCLUDED.display_order;

-- 3. Educación
INSERT INTO public.education (
  slug, institution, degree, field_of_study, education_level, location,
  start_date, end_date, is_current, description, highlights, visibility, display_order
)
VALUES
  ('upc-ingenieria-sistemas', 'Universidad Peruana de Ciencias Aplicadas (UPC)', 'Ingeniería de Sistemas (Systems Engineering)', 'Ingeniería de Sistemas y Tecnologías de Información', 'Pregrado (En curso)', 'Lima, Perú', '2025-04-01', '2028-09-01', TRUE, 'Formación universitaria en curso (abril 2025 – septiembre 2028 estimado) orientada a ingeniería de software, arquitectura de sistemas, infraestructura TI y gestión tecnológica.', ARRAY['Estudiante activo desde abril de 2025 (egreso estimado septiembre 2028)', 'Complementa formación técnica previa con experiencia laboral en banca, seguros y sector público'], 'public_ai', 1),
  ('senati-desarrollo-software', 'SENATI', 'Técnico Profesional en Desarrollo de Software', 'Desarrollo de Software', 'Técnico Profesional (Constancia de Egresado)', 'Lima, Perú', '2021-09-01', '2024-06-01', FALSE, 'Carrera técnica (septiembre 2021 – junio 2024) con experiencia práctica en Java, JavaScript, SQL y Microsoft Azure. Aplicación de metodologías ágiles, ciclo de vida de desarrollo de software (SDLC) y calidad del software a través de proyectos reales y prácticas en empresas.', ARRAY['Constancia de Egresado (junio de 2024)', 'Base práctica en Java, JavaScript, SQL, Microsoft Azure y metodologías ágiles (SDLC)'], 'public_ai', 2)
ON CONFLICT (slug) DO UPDATE SET
  institution = EXCLUDED.institution,
  degree = EXCLUDED.degree,
  field_of_study = EXCLUDED.field_of_study,
  education_level = EXCLUDED.education_level,
  location = EXCLUDED.location,
  start_date = EXCLUDED.start_date,
  end_date = EXCLUDED.end_date,
  is_current = EXCLUDED.is_current,
  description = EXCLUDED.description,
  highlights = EXCLUDED.highlights,
  visibility = EXCLUDED.visibility,
  display_order = EXCLUDED.display_order;

-- 4. Certificaciones (45 registros)
INSERT INTO public.certifications (
  slug, name, issuer, issue_date, expiration_date, credential_id, credential_url, skills, description, visibility, display_order
)
VALUES
  ('cisco-introduction-to-iot', 'Introduction to IoT', 'Cisco', '2026-10-01', NULL, '', 'https://www.credly.com/badges/699c73a8-1430-4cf6-bbfd-493268bf733d/linked_in_profile', ARRAY['Transformación digital', 'Internet de las cosas'], 'Cisco verifies the earner of this badge successfully completed the Introduction to Internet of Things course. The holder of this student-level credential has introductory knowledge of IoT and has an understanding how it enables the Digital Transformation along with emerging technologies such as data analytics, AI/ML and the increased attention on cybersecurity. They understand the importance of Intent Based Networking to be able to connect and secure tens of billions of new devices with ease.', 'public_ai', 1),
  ('linkedin-seguridad-de-microsoft-esencial-conceptos-soluciones-y-proteccion-basad', 'Seguridad de Microsoft esencial: Conceptos, soluciones y protección basada en inteligencia artificial', 'LinkedIn', '2026-06-01', NULL, '', 'https://www.linkedin.com/learning/certificates/6fd80a72d8081bf62b894c92e8959b0fe8888166543f82766bfdf27d8e3b104c/', ARRAY['Seguridad de Microsoft', 'Ciberseguridad'], '¡Acabo de terminar el curso «Seguridad de Microsoft esencial: Conceptos, soluciones y protección basada en inteligencia artificial» de Andreu Adrover Llinás y Bryan Li! Échale un vistazo: https://www.linkedin.com/learning/certificates/6fd80a72d8081bf62b894c92e8959b0fe8888166543f82766bfdf27d8e3b104c?trk=share_certificate #seguridaddemicrosoft #ciberseguridad.', 'public_ai', 2),
  ('linkedin-microsoft-azure-ia-esencial-introduccion-a-workloads-y-machine-learning', 'Microsoft Azure IA esencial: Introducción a Workloads y Machine Learning en Azure', 'LinkedIn', '2026-06-01', NULL, '', 'https://www.linkedin.com/learning/certificates/2dc719f8a49ae5fe741a41c57f390bce291d0428077129b1251f394a80e89ac5/', ARRAY['IA generativa', 'IA responsable'], '¡He acabado el curso «Microsoft Azure IA esencial: Introducción a Workloads y Machine Learning en Azure»! Échale un vistazo: https://www.linkedin.com/learning/certificates/2dc719f8a49ae5fe741a41c57f390bce291d0428077129b1251f394a80e89ac5', 'public_ai', 3),
  ('linkedin-trucos-y-consejos-para-escribir-mejor-en-espanol', 'Trucos y consejos para escribir mejor en español', 'LinkedIn', '2026-03-01', NULL, '', 'https://www.linkedin.com/learning/certificates/8fdee8e888e1171eeca8efd8e9891349fac2e767fbd6c4793543accfb3dbb3c8/', ARRAY['Comunicación', 'Redacción'], '', 'public_ai', 4),
  ('project-management-institute-atencion-al-cliente-ideas-consejos-y-trucos', 'Atención al cliente: Ideas, consejos y trucos', 'Project Management Institute', '2026-03-01', NULL, '', 'https://www.linkedin.com/learning/certificates/95f8c0531066796cda606151787420b17b1781c41fd86c9caa0ccbf42766d63d/', ARRAY['Situaciones difíciles', 'Relaciones con Clientes'], '¡Acabo de terminar el curso «Atención al cliente: Ideas, consejos y trucos» de Marc Alonso Martínez! Échale un vistazo: https://www.linkedin.com/learning/certificates/95f8c0531066796cda606151787420b17b1781c41fd86c9caa0ccbf42766d63d?trk=share_certificate #relacionesconclientes #serviciodeatenciónalcliente #situacionesdifíciles.', 'public_ai', 5),
  ('linkedin-atencion-al-cliente-escalation-specialist-esencial', 'Atención al cliente: Escalation specialist esencial', 'LinkedIn', '2026-03-01', NULL, '', 'https://www.linkedin.com/learning/certificates/13a02377a994c780f6bf37dcd39005caa8d55153ec2cd447ab1fb3c3fad7035d/', ARRAY['Gestión de conflictos con el cliente', 'Atención al cliente'], '¡Acabo de terminar el curso «Atención al cliente: Escalation specialist esencial» de Jose Gaviero! Échale un vistazo: https://www.linkedin.com/learning/certificates/13a02377a994c780f6bf37dcd39005caa8d55153ec2cd447ab1fb3c3fad7035d?trk=share_certificate #gestióndeconflictosconelcliente #atenciónalcliente.', 'public_ai', 6),
  ('project-management-institute-fundamentos-de-kanban-para-desarrollo-de-software', 'Fundamentos de Kanban para desarrollo de software', 'Project Management Institute', '2026-03-01', NULL, '', 'https://www.linkedin.com/learning/certificates/10f274c5abe118224e49b55b6eb9ac0c36ca0cb355b38299a24a1e04f341ecf1/', ARRAY['Kanban'], '¡Acabo de terminar el curso «Fundamentos de Kanban para desarrollo de software» de Carlos Solís! Échale un vistazo: https://www.linkedin.com/learning/certificates/21e6840c1b5f68a7c3c091279b35e52e6fde066135b0e51fec18054bfe0b4b80?trk=share_certificate #kanban.', 'public_ai', 7),
  ('project-management-institute-fundamentos-de-la-gestion-del-tiempo', 'Fundamentos de la gestión del tiempo', 'Project Management Institute', '2026-03-01', NULL, '', 'https://www.linkedin.com/learning/certificates/5f7b7e7d5b2ad9724296d5f379094c6b92d1cdf61bdf3fc465a248a5d5fa8b67/', ARRAY['Gestión del tiempo'], '¡Acabo de terminar el curso «Fundamentos de la gestión del tiempo» de Francisco Rabano! Échale un vistazo: https://www.linkedin.com/learning/certificates/5f7b7e7d5b2ad9724296d5f379094c6b92d1cdf61bdf3fc465a248a5d5fa8b67?trk=share_certificate #gestióndeltiempo.', 'public_ai', 8),
  ('linkedin-microsoft-entra-id-identidad-autenticacion-y-autorizacion-en-azure', 'Microsoft Entra ID: Identidad, autenticación y autorización en Azure', 'LinkedIn', '2026-02-01', NULL, '', 'https://www.linkedin.com/learning/certificates/cbe2046f61bb62ca46c269266a1e9eb4889318bf92f90528b0415ed907cf1951/', ARRAY[]::TEXT[], '', 'public_ai', 9),
  ('linkedin-microsoft-365-para-administradores-monitorizacion-y-solucion-de-problem', 'Microsoft 365 para administradores: Monitorización y solución de problemas', 'LinkedIn', '2026-02-01', NULL, '', 'https://www.linkedin.com/learning/certificates/667b788046db8322ba4052bee6e4b2d60a3fd1f579c162d530fc9f65ad039b34/', ARRAY[]::TEXT[], '', 'public_ai', 10),
  ('linkedin-windows-11-para-profesionales-it-administracion-local', 'Windows 11 para profesionales IT: Administración local', 'LinkedIn', '2026-01-01', NULL, '', 'https://www.linkedin.com/learning/certificates/abfe44eb9d8798e11f1a8486307470d7e46baf0ae43d70646819a8464dcf6ec7/', ARRAY['Windows', 'Windows 11'], '«¡He acabado el curso Windows 11 para profesionales IT: Administración local» de 📎Octavio Rodríguez«. Échale un vistazo: https://www.linkedin.com/learning/certificates/abfe44eb9d8798e11f1a8486307470d7e46baf0ae43d70646819a8464dcf6ec7 #windows11 #windows»', 'public_ai', 11),
  ('linkedin-gestion-de-la-nube-con-microsoft-intune', 'Gestión de la nube con Microsoft Intune', 'LinkedIn', '2026-01-01', NULL, '', 'https://www.linkedin.com/learning/certificates/9a50b9452f43468dab95ee5d8bd00297d560a20c9cd814e1d0b1e2d12d25c453/', ARRAY['Microsoft Intune', 'Gestión en la nube'], '¡He acabado el curso «Gestión de la nube con Microsoft Intune»! Échale un vistazo: https://www.linkedin.com/learning/certificates/9a50b9452f43468dab95ee5d8bd00297d560a20c9cd814e1d0b1e2d12d25c453 #microsoftintune #gestiónenlanube', 'public_ai', 12),
  ('linkedin-soporte-it-para-una-plantilla-hibrida', 'Soporte IT para una plantilla híbrida', 'LinkedIn', '2026-01-01', NULL, '', 'https://www.linkedin.com/learning/certificates/e138b0e1b185449f58c528ec6f2566482e2b3e0258040aa3d12cf2e4564b821b/', ARRAY['Gestión de personal a distancia'], '«¡He acabado el curso Soporte IT para una plantilla híbrida» de Professor Robert McMillen, MBA, MCT«. Échale un vistazo: https://www.linkedin.com/learning/certificates/e138b0e1b185449f58c528ec6f2566482e2b3e0258040aa3d12cf2e4564b821b #gestióndepersonaladistancia #soportetécnico»', 'public_ai', 13),
  ('linkedin-soporte-it-trucos', 'Soporte IT: Trucos', 'LinkedIn', '2026-01-01', NULL, '', 'https://www.linkedin.com/learning/certificates/8bb8d8de97c936158d814e8a70ebc649595bf04a944574782e643892b0364e35/', ARRAY['Soporte técnico'], '¡He acabado el curso «Soporte IT: Trucos»! Échale un vistazo: https://www.linkedin.com/learning/certificates/8bb8d8de97c936158d814e8a70ebc649595bf04a944574782e643892b0364e35 #soportetécnico', 'public_ai', 14),
  ('linkedin-windows-server-active-directory', 'Windows Server: Active Directory', 'LinkedIn', '2026-01-01', NULL, '', 'https://www.linkedin.com/learning/certificates/e44ac6a903010e8e10a8839a84d3f5beee882742cde73840ebeef70941740fe0/', ARRAY['Active Directory', 'Windows Server'], '¡He acabado el curso «Windows Server: Active Directory»! Échale un vistazo: https://www.linkedin.com/learning/certificates/e44ac6a903010e8e10a8839a84d3f5beee882742cde73840ebeef70941740fe0 #directorioactivo #windowsserver', 'public_ai', 15),
  ('microsoft-fundamentos-profesionales-en-ciberseguridad-por-microsoft-y-linkedin', 'Fundamentos profesionales en ciberseguridad, por Microsoft y LinkedIn', 'Microsoft', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/7cb34bfe22388d596a0f4bfc562954c6694ef221a16880f1ff861be9f81c6c3c/', ARRAY['Gestión de amenazas y vulnerabilidades'], '¡He acabado el curso «Fundamentos profesionales en ciberseguridad, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/7cb34bfe22388d596a0f4bfc562954c6694ef221a16880f1ff861be9f81c6c3c', 'public_ai', 16),
  ('microsoft-microsoft-copilot-para-productividad-por-microsoft-y-linkedin', 'Microsoft Copilot para productividad, por Microsoft y LinkedIn', 'Microsoft', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/9acedeb58522269c8fe8b55b5f365d441e16cdad64f66e4ac914b25f33668e3f/', ARRAY['Herramientas de IA generativa', 'IA para negocios'], '¡He acabado el curso «Microsoft Copilot para productividad, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/9acedeb58522269c8fe8b55b5f365d441e16cdad64f66e4ac914b25f33668e3f', 'public_ai', 17),
  ('project-management-institute-usa-copilot-ai-para-acceder-a-informacion-segura-de', 'Usa Copilot AI para acceder a información segura de tu organización', 'Project Management Institute', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/b0c77b7f25edbf850646701d043e321a580ee784bf98b72efd2397593b50d653/?trk=share_certificate', ARRAY['Seguridad de los datos', 'IA para negocios'], '', 'public_ai', 18),
  ('linkedin-outlook-y-copilot-maximiza-la-eficiencia-de-tu-jornada-laboral', 'Outlook y Copilot: Maximiza la eficiencia de tu jornada laboral', 'LinkedIn', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/745c225942a351af2a1d257f45f0928145b3ac6915f1f8c23542b745ed15009f/?trk=share_certificate', ARRAY['Microsoft Outlook', 'Herramientas de IA generativa'], '', 'public_ai', 19),
  ('linkedin-word-y-copilot-crea-y-perfecciona-documentos-con-ia', 'Word y Copilot: Crea y perfecciona documentos con IA', 'LinkedIn', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/16dba3a54da6626f0dc05ca5b3657a54fbfd9ee4b4b0682b93e7549215092de3/?trk=share_certificate', ARRAY['Herramientas de IA generativa', 'Microsoft Copilot'], '', 'public_ai', 20),
  ('linkedin-excel-y-copilot-analisis-de-datos-asistido-por-ia', 'Excel y Copilot: Análisis de datos asistido por IA', 'LinkedIn', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/6b8bb4159428063a2ab9bf97702d80bd7a8e202726cc0f4af100ad43c03fc7db/?trk=share_certificate', ARRAY['Análisis de datos', 'IA para negocios'], '', 'public_ai', 21),
  ('linkedin-copilot-en-powerpoint-crea-presentaciones-impactantes-con-inteligencia-', 'Copilot en PowerPoint: crea presentaciones impactantes con inteligencia artificial', 'LinkedIn', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/f5e141a7790ae8d1d86f619a59977f0a93256d7703206542c6ba00fde2211db5/?trk=share_certificate', ARRAY['Microsoft PowerPoint', 'IA para negocios'], '', 'public_ai', 22),
  ('project-management-institute-teams-y-copilot-colaboracion-potenciada-por-ia', 'Teams y Copilot: Colaboración potenciada por IA', 'Project Management Institute', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/38923ce742f3c2981ea93ce1d7e9c22ae4e7f27c309c4fc9102f47098f6158cb/?trk=share_certificate', ARRAY['Microsoft Teams', 'IA para negocios'], '', 'public_ai', 23),
  ('project-management-institute-copilot-para-microsoft-365-el-arte-de-escribir-prom', 'Copilot para Microsoft 365: El arte de escribir prompts', 'Project Management Institute', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/47bab0bbd95ea2cfff5ebb7dfa18155a1df6b987cdd605789f4fed4c873951db/?trk=share_certificate', ARRAY['IA para negocios', 'Microsoft Copilot'], '', 'public_ai', 24),
  ('linkedin-aprende-microsoft-365-copilot', 'Aprende Microsoft 365 Copilot', 'LinkedIn', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/a09cd4e11bac09e9b25200f47183afa54550739264886982b9afe1456f7d7647/?trk=share_certificate', ARRAY['Herramientas de IA generativa', 'Microsoft Copilot'], '¡He acabado el curso «Aprende Microsoft 365 Copilot»! Échale un vistazo: https://www.linkedin.com/learning/certificates/a09cd4e11bac09e9b25200f47183afa54550739264886982b9afe1456f7d7647 #microsoftcopilot #microsoft365 #inteligenciaartificial #herramientasdeiagenerativa', 'public_ai', 25),
  ('linkedin-microsoft-copilot-para-seguridad', 'Microsoft Copilot para Seguridad', 'LinkedIn', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/3233f5deb8ab539fcad39a383e5e5f5976abbd4f35ceb3f048bda7ccae11b749/?trk=share_certificate', ARRAY['Microsoft Copilot', 'Ciberseguridad'], '', 'public_ai', 26),
  ('project-management-institute-aprende-analisis-de-datos-fundamentos', 'Aprende análisis de datos: fundamentos', 'Project Management Institute', '2024-07-01', NULL, '', 'https://www.linkedin.com/learning/certificates/9ccb7fb8085d8590d99a45544ca0fc4c4a6f7380b49af18ff62e0a57979e0504/?trk=share_certificate', ARRAY['Análisis de datos', 'Analítica de datos'], '', 'public_ai', 27),
  ('linkedin-aprende-data-science-conceptos-basicos', 'Aprende data science: Conceptos básicos', 'LinkedIn', '2024-07-01', NULL, '', 'https://www.linkedin.com/learning/certificates/eae449e702311a9074fe5b8a9795092b80b2b9ed6c8453efd0fcb5adacc53f60/?trk=share_certificate', ARRAY[]::TEXT[], '', 'public_ai', 28),
  ('project-management-institute-aprende-analisis-de-datos-ampliacion-y-aplicacion-d', 'Aprende análisis de datos: Ampliación y aplicación de los conocimientos básicos', 'Project Management Institute', '2024-07-01', NULL, '', 'https://www.linkedin.com/learning/certificates/3503230742d4bfffe56a63407239e7174146949fea77074afdb695ac734e1b7e/?trk=share_certificate', ARRAY['Análisis de datos', 'Analítica de datos'], '', 'public_ai', 29),
  ('linkedin-aprende-data-science-cuenta-historias-con-los-datos', 'Aprende data science: Cuenta historias con los datos', 'LinkedIn', '2024-07-01', NULL, '', 'https://www.linkedin.com/learning/certificates/b9306a0f6b41c402e3427ef651faaefda3f09c9a362cdec0f95af4340c91619c/?trk=share_certificate', ARRAY['Narración de datos'], '', 'public_ai', 30),
  ('linkedin-introduccion-a-las-habilidades-profesionales-en-analisis-de-datos', 'Introducción a las habilidades profesionales en análisis de datos', 'LinkedIn', '2024-07-01', NULL, '', 'https://www.linkedin.com/learning/certificates/cca395f0fef358dcd12fd8587b45ea5f8e239f80b620356987fd284923d5e3e9/?trk=share_certificate', ARRAY['Análisis de datos', 'Analítica de datos'], '', 'public_ai', 31),
  ('project-management-institute-fundamentos-de-ciberseguridad', 'Fundamentos de ciberseguridad', 'Project Management Institute', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/a94e761dbbb38218702ec766a3f08eda1ac9a5bcb5c10503f2c780431fedca07/?trk=share_certificate', ARRAY['Ciberseguridad'], '', 'public_ai', 32),
  ('project-management-institute-panoramica-de-amenazas-a-la-ciberseguridad', 'Panorámica de amenazas a la ciberseguridad', 'Project Management Institute', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/ef84f166972f8e7102ed6df6e77a3a02a7dc18842ae00648149d758e79d6d416/?trk=share_certificate', ARRAY['Gestión de riesgos de TI', 'Ciberseguridad'], '', 'public_ai', 33),
  ('project-management-institute-concienciacion-en-ciberseguridad-terminologia-de-ci', 'Concienciación en ciberseguridad: Terminología de ciberseguridad', 'Project Management Institute', '2025-05-01', NULL, '', 'https://www.linkedin.com/learning/certificates/af8bc81451a8605dc30f298fb8da1248969eba8a71acfe652370f76ea852e2ba/?trk=share_certificate', ARRAY['Sensibilización sobre la seguridad de la información', 'Ciberseguridad'], '', 'public_ai', 34),
  ('microsoft-fundamentos-profesionales-del-analisis-de-datos-por-microsoft-y-linked', 'Fundamentos profesionales del análisis de datos, por Microsoft y LinkedIn', 'Microsoft', '2024-07-01', NULL, '', 'https://www.linkedin.com/learning/certificates/218ea3dba98022586381ae2fc5d4d8173893d8dc00143113e0ea42b488205db8/', ARRAY['Análisis de datos', 'Visualización de datos'], '¡He acabado el curso «Fundamentos profesionales del análisis de datos, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/218ea3dba98022586381ae2fc5d4d8173893d8dc00143113e0ea42b488205db8', 'public_ai', 35),
  ('cisco-networking-academy-networking-essentials', 'Networking Essentials', 'Cisco Networking Academy', '2022-02-01', NULL, 'RODRIGO ALONSOCHAVARRY ORTIZ A-NE-PP29-202120-certificate.pdf', '', ARRAY['Networking Essentials', 'Networking'], 'Por haber finalizado el curso Networking Essentials de Cisco Networking Academy®', 'public_ai', 36),
  ('cisco-networking-academy-introduccion-a-la-seguridad-cibernetica', 'Introducción a la Seguridad Cibernética', 'Cisco Networking Academy', '2021-11-01', NULL, 'RODRIGO ALONSOCHAVARRY ORTIZ A-CS-PP29-202120-certificate.pdf', '', ARRAY['Seguridad Cibernética', 'Ciberseguridad'], 'Por haber completado el curso de Introducción a la Seguridad Cibernética de Cisco Networking Academy®', 'public_ai', 37),
  ('cisco-networking-academy-entrepreneurship', 'Entrepreneurship', 'Cisco Networking Academy', '2021-11-01', NULL, 'RODRIGO ALONSOCHAVARRY ORTIZ A-EMP-PP29-202120-certificate.pdf', '', ARRAY['Emprendimiento'], 'Por completar el curso Entrepreneurship del Cisco Networking Academy®.', 'public_ai', 38),
  ('cisco-networking-academy-introduccion-a-iot', 'Introducción a IoT', 'Cisco Networking Academy', '2021-10-01', NULL, 'RODRIGO ALONSOCHAVARRY ORTIZ A-IOT-PP29-202120-certificate.pdf', '', ARRAY['IoT'], 'Por haber finalizado el curso Cisco Networking Academy® Introduction to IoT (Introducción a IoT de Cisco Networking Academy®)', 'public_ai', 39),
  ('cisco-networking-academy-get-connected', 'Get Connected', 'Cisco Networking Academy', '2021-10-01', NULL, 'RODRIGO ALONSOCHAVARRY ORTIZ A-GC-PP29-202120-certificate.pdf', '', ARRAY['Get Connected'], 'Por completar el curso Get Connected del programa Cisco Networking Academy®', 'public_ai', 40),
  ('netzun-crea-tu-sitio-web-facilmente-con-wordpress', 'Crea tu sitio web fácilmente con Wordpress', 'Netzun', '2024-04-01', NULL, '0D25C5F4', 'https://plus-api.netzun.com/api/v1/certificate/new-viewer/0D25C5F4/', ARRAY[]::TEXT[], 'Este documento certifica que el usuario Rodrigo Chavarry ha completado 3 horas y 45 minutos del curso de Crea tu sitio web fácilmente con Wordpress dentro de Netzun de manera online el 02 de Abril del 2024', 'public_ai', 41),
  ('linkedin-fundamentos-de-la-programacion-mas-alla-de-lo-basico', 'Fundamentos de la programación: Más allá de lo básico', 'LinkedIn', '2024-06-01', NULL, '', 'https://www.linkedin.com/learning/certificates/eb9ffeb904899c0a15e74c6ddbfb729bbb67f6daa78d4b304de9ccaf0a1bb1bb/', ARRAY['Lenguajes de programación', 'Python'], '', 'public_ai', 42),
  ('microsoft-fundamentos-profesionales-del-desarrollo-de-software-por-microsoft-y-l', 'Fundamentos profesionales del desarrollo de software, por Microsoft y LinkedIn', 'Microsoft', '2023-04-01', NULL, '', 'https://www.linkedin.com/learning/certificates/594738617a7332229866b04eb8207bfd56299fe0e04e73e22983135ef1f4a8a7/', ARRAY['Fundamentos de programación', 'Seguridad Cibernética'], '¡He acabado el curso «Fundamentos profesionales del desarrollo de software, por Microsoft y LinkedIn»! Échale un vistazo: https://www.linkedin.com/learning/certificates/594738617a7332229866b04eb8207bfd56299fe0e04e73e22983135ef1f4a8a7', 'public_ai', 43),
  ('linkedin-introduccion-a-las-habilidades-profesionales-en-el-desarrollo-de-softwa', 'Introducción a las habilidades profesionales en el desarrollo de software', 'LinkedIn', '2023-03-01', NULL, '', 'https://www.linkedin.com/learning/certificates/33ef11f0325e727184378ed7d2d8a6bee1e632a52005b4e2a12c9cbf25453c2a/', ARRAY['Fundamentos de programación', 'Seguridad Cibernética'], '', 'public_ai', 44),
  ('linkedin-fundamentos-esenciales-de-la-programacion', 'Fundamentos esenciales de la programación', 'LinkedIn', '2023-04-01', NULL, '', 'https://www.linkedin.com/learning/certificates/3ce1b1441492e0a9a6eaf16d81ed2987efb7d2f758041b1b6fdc722f09fd0dc6/', ARRAY['Fundamentos de programación', 'Seguridad Cibernética'], '', 'public_ai', 45)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  issuer = EXCLUDED.issuer,
  issue_date = EXCLUDED.issue_date,
  credential_id = EXCLUDED.credential_id,
  credential_url = EXCLUDED.credential_url,
  skills = EXCLUDED.skills,
  description = EXCLUDED.description,
  visibility = EXCLUDED.visibility,
  display_order = EXCLUDED.display_order;

-- 5. Inventario de Habilidades
INSERT INTO public.skills_inventory (
  slug, name, category, proficiency_level, years_of_experience, context_notes, visibility, display_order
)
VALUES
  ('azure-virtual-desktop', 'Azure Virtual Desktop (AVD)', 'cloud_infra', 'Avanzado', 1.5, 'Administración de escritorios virtuales para +1,500 usuarios en MiBanco (Stefanini LATAM).', 'public_ai', 1),
  ('vmware-vsphere', 'VMware vSphere', 'cloud_infra', 'Intermedio-Avanzado', 1.5, 'Mantenimiento de entornos de virtualización corporativa para entorno bancario.', 'public_ai', 2),
  ('microsoft-azure-az900', 'Microsoft Azure (AVD, Entra ID & Azure AI)', 'cloud_infra', 'Intermedio', 1.5, 'Administración en Azure Virtual Desktop (AVD), identidad en Entra ID y cursos certificados en Workloads/ML en Azure.', 'public_ai', 3),
  ('active-directory-entra-id', 'Active Directory & Microsoft Entra ID', 'cybersecurity_iam', 'Avanzado', 1.5, 'ADUC, GPO, unidades organizativas, identidad, autenticación/autorización en Azure y controles Zero Trust.', 'public_ai', 4),
  ('microsoft-intune-sccm', 'Microsoft Intune & SCCM', 'endpoints_itsm', 'Avanzado', 1.5, 'Enrolamiento masivo (700 laptops), despliegue de software, parches de seguridad y gestión cloud MDM.', 'public_ai', 5),
  ('bitlocker-borrado-seguro', 'BitLocker & Borrado Seguro', 'cybersecurity_iam', 'Avanzado', 1.5, 'Cifrado de endpoints y sanitización de 300 equipos obsoletos en Pacífico Seguros.', 'public_ai', 6),
  ('vpn-cisco-globalprotect', 'Cisco Secure Client & GlobalProtect VPN', 'cybersecurity_iam', 'Intermedio-Avanzado', 1.5, 'Mantenimiento y soporte de acceso remoto seguro en entornos bancarios.', 'public_ai', 7),
  ('itsm-jira-ivanti', 'ITSM (Jira Service Desk, Ivanti, SLA N1/N2)', 'endpoints_itsm', 'Avanzado', 1.5, 'Gestión de 7-12 casos diarios con 90%-92% de resolución efectiva y cumplimiento de SLA.', 'public_ai', 8),
  ('powershell-batch', 'PowerShell & Batch (.bat/.cmd)', 'automation_dev', 'Avanzado', 1.5, 'Automatización de consultas masivas de dominio y diagnóstico, reduciendo tiempos operativos en 35%.', 'public_ai', 9),
  ('python', 'Python', 'automation_dev', 'Intermedio', 2, 'Scripting de automatización operativa y fundamentos de programación.', 'public_ai', 10),
  ('nextjs-react-typescript', 'TypeScript, JavaScript, React, Next.js & Node.js', 'automation_dev', 'Avanzado', 3, 'Desarrollo full-stack de sistemas web comerciales, institucionales y portafolio personal.', 'public_ai', 11),
  ('java-sdlc', 'Java & Metodologías Ágiles (SDLC / Kanban)', 'automation_dev', 'Intermedio', 2, 'Formación práctica en SENATI (proyectos reales) y certificación PMI en Kanban.', 'public_ai', 12),
  ('sql-supabase-prisma', 'SQL, Supabase & Prisma', 'automation_dev', 'Avanzado', 2.5, 'Modelado relacional, consultas SQL, APIs REST y almacenamiento cloud (Cloudflare R2).', 'public_ai', 13),
  ('pos-facturacion-sunat', 'Sistemas POS, Código de Barras & Facturación SUNAT', 'pos_commercial', 'Avanzado', 1.5, 'Implementación integral en Octa Inversiones (Nubefact API, stock en tiempo real, caja).', 'public_ai', 14),
  ('excel-analisis-datos', 'Excel Avanzado (VBA/Dashboards) & Análisis de Datos', 'endpoints_itsm', 'Avanzado', 2.5, 'Dashboard para control de 500 equipos en Pacífico, inventario patrimonial en EsSalud y ruta Microsoft/PMI de Análisis de Datos.', 'public_ai', 15),
  ('gestion-patrimonial-auditoria', 'Gestión Patrimonial, Control de Activos & Auditoría', 'endpoints_itsm', 'Intermedio-Avanzado', 0.5, 'Conciliación física/documental, consolidación institucional y reportes de auditoría en EsSalud.', 'public_ai', 16),
  ('crm-atencion-cliente-capacitacion', 'CRM, Escalamiento, Capacitación & Documentación', 'soft_skills', 'Avanzado', 3, 'Cartera IziPay (BIO), inducción a +200 colaboradores en BBVA, 95% satisfacción en iSupport y certificación Escalation Specialist.', 'public_ai', 17)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  proficiency_level = EXCLUDED.proficiency_level,
  years_of_experience = EXCLUDED.years_of_experience,
  context_notes = EXCLUDED.context_notes,
  visibility = EXCLUDED.visibility,
  display_order = EXCLUDED.display_order;

-- 6. Base de Conocimiento Narrativa
INSERT INTO public.knowledge_entries (
  slug, title, entry_type, content_markdown, tags, visibility, display_order
)
VALUES
  ('perfil-multidisciplinario-3-enfoques', 'Perfil profesional multidisciplinario (3 especializaciones)', 'bio_note', 'Rodrigo combina tres líneas de especialización complementarias según el contexto:

1. **Especialista en Infraestructura TI, Cloud & Ciberseguridad:** Gestión de entornos híbridos, virtualización (Azure Virtual Desktop, VMware vSphere), IAM (Active Directory, Entra ID, Zero Trust), gestión centralizada de endpoints (Intune, SCCM) y automatización (PowerShell, Python).
2. **Technical Support L2 (Entornos Corporativos):** Resolución de incidencias N2 bajo marcos ITSM (Jira, Ivanti), cumplimiento de SLA (90%–92%, 7–12 casos diarios), soporte VPN (Cisco Secure Client, GlobalProtect) y BitLocker.
3. **Técnico de Soporte e Implementación de Sistemas & Desarrollo:** Despliegue masivo de estaciones de trabajo y periféricos, implementación de sistemas Punto de Venta (POS) con lectores de códigos de barras y facturación electrónica SUNAT, capacitación de usuarios y desarrollo web con Next.js/React/Supabase.', ARRAY['identidad', 'especializaciones', 'infraestructura', 'soporte-n2', 'implementacion'], 'public_ai', 1),
  ('proyecto-octa-inversiones-pos', 'Proyecto Clave: Octa Inversiones — Sistema Comercial, POS & Facturación SUNAT', 'project_context', '**Descripción:** Sistema web integral de gestión comercial, ventas en mostrador (POS), control de inventarios en tiempo real y facturación electrónica SUNAT.

**Rol de Rodrigo:** Diseño técnico, desarrollo full-stack e implementación operativa.
- Implementó módulo de Punto de Venta (POS) rápido compatible con escáneres de código de barras.
- Integró emisión de comprobantes electrónicos SUNAT vía **Nubefact API** y gestión de roles de usuario.
- Capacitó a operadores comerciales en flujo de ventas, apertura/cierre de caja, administración de productos y contingencias operativas.

**Stack:** Next.js, React, Supabase, Nubefact API, lectores de código de barras.', ARRAY['octa-inversiones', 'pos', 'sunat', 'nubefact', 'nextjs', 'supabase'], 'public_ai', 2),
  ('proyecto-codigo-1032-cloud', 'Proyecto Clave: Código 10.32 — Plataforma Web Institucional & Nube', 'project_context', '**Descripción:** Plataforma web institucional con módulos interactivos 360° y almacenamiento distribuido en la nube.

**Aporte clave:** Implementación de módulos visuales interactivos 360° y arquitectura de almacenamiento de medios con **Cloudflare R2**.', ARRAY['codigo-1032', 'cloudflare-r2', 'web', 'cloud'], 'public_ai', 3),
  ('star-automatizacion-mibanco', 'Caso STAR: Reducción del 35% en tiempos de diagnóstico en MiBanco', 'story_star', '- **Situación:** En la operación de soporte N2 para MiBanco (Stefanini LATAM, Surquillo) con más de 1,500 usuarios en Azure Virtual Desktop/VMware y 1,000 endpoints (7 a 12 casos diarios a nivel nacional), las consultas de dominio y diagnósticos rutinarios consumían tiempo operativo crítico.
- **Tarea:** Optimizar los tiempos de atención y mantener un cumplimiento estricto de SLA.
- **Acción:** Desarrolló scripts personalizados en PowerShell y Batch para automatizar tareas repetitivas y consultas masivas en Active Directory y Entra ID, integrados al flujo ITSM en Jira e Ivanti.
- **Resultado:** Redujo en un **35%** el tiempo de diagnóstico operativo y alcanzó entre **90% y 92%** de resolución efectiva en primer contacto / cumplimiento de SLA.', ARRAY['star', 'mibanco', 'stefanini', 'powershell', 'avd', 'sla'], 'public_ai', 4),
  ('star-despliegue-masivo-pacifico', 'Caso STAR: Despliegue de 700 laptops y control de 500 equipos en Pacífico Seguros', 'story_star', '- **Situación:** Proyecto de renovación tecnológica masiva en Pacífico Seguros (vía S&R Soluciones T.I, San Isidro) con plazos ajustados y estrictas políticas de seguridad.
- **Tarea:** Desplegar 700 laptops corporativas con Windows 11 Enterprise en 30 días, controlar 500 equipos devueltos y asegurar 300 equipos obsoletos.
- **Acción:** Ejecutó el enrolamiento masivo en Microsoft Intune (incluyendo accesos, OneDrive y directivas de seguridad), actualizó drivers con HP Image Assistant (HPIA), diseñó un dashboard automatizado en Excel para inventario/actas de 500 equipos y aplicó cifrado BitLocker + borrado seguro a 300 equipos retirados.
- **Resultado:** Cumplió el despliegue de las **700 laptops en 30 días** y garantizó trazabilidad total de inventario y cumplimiento de ciberseguridad.', ARRAY['star', 'pacifico-seguros', 'intune', 'windows-11', 'bitlocker', 'hpia', 'onedrive'], 'public_ai', 5),
  ('star-habilitacion-bbva', 'Caso STAR: Habilitación de +200 puestos en BBVA en menos de 20 min por usuario', 'story_star', '- **Situación:** Incorporación masiva de colaboradores en sede bancaria corporativa de BBVA (San Isidro) que requerían operatividad inmediata.
- **Tarea:** Montar puestos de trabajo, gestionar entrega/disponibilidad de equipos, configurar accesos de dominio e inducir a los usuarios.
- **Acción:** Realizó montaje físico, validación de conectividad, credenciales AD y capacitación directa a usuarios finales, coordinando escalamientos complejos con infraestructura.
- **Resultado:** Habilitó operativamente **+200 puestos de trabajo** resolviendo incidencias en **menos de 20 minutos promedio** por usuario.', ARRAY['star', 'bbva', 'onboarding', 'active-directory', 'on-site'], 'public_ai', 6),
  ('faq-sectores-experiencia', 'FAQ: Sectores e industrias en los que ha trabajado Rodrigo', 'faq', 'Rodrigo cuenta con experiencia comprobada en:
- **Sector Bancario:** MiBanco (vía Stefanini LATAM) y BBVA (vía S&R Soluciones T.I).
- **Sector Asegurador:** Pacífico Seguros (vía S&R Soluciones T.I).
- **Sector Salud Público:** EsSalud (Gestión Patrimonial e Inventario de Bienes).
- **Servicios Técnicos Especializados (Apple):** iSupport (más de 150 equipos iPhone/iPad/iMac con 95% de satisfacción).
- **Fintech / Medios de Pago & Atención Comercial:** Cartera IziPay (vía BIO Business Intelligence Outsourcing).
- **Comercio / Retail & Soluciones Web:** Octa Inversiones (POS y facturación SUNAT) y Código 10.32.', ARRAY['faq', 'sectores', 'banca', 'seguros', 'salud', 'fintech', 'retail'], 'public_ai', 7)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  entry_type = EXCLUDED.entry_type,
  content_markdown = EXCLUDED.content_markdown,
  tags = EXCLUDED.tags,
  visibility = EXCLUDED.visibility,
  display_order = EXCLUDED.display_order;

-- 7. Documentos Fuente
INSERT INTO public.knowledge_documents (
  slug, title, doc_type, storage_path, extracted_text, visibility
)
VALUES
  ('cv-especialista-infraestructura-ti', 'CV - Especialista en Infraestructura TI', 'cv', '', 'Versión de CV enfocada en Infraestructura TI, Cloud (Azure AVD, VMware, AZ-900), Ciberseguridad (Zero Trust, BitLocker, IAM, VPN) y Automatización (PowerShell, Python).', 'private'),
  ('cv-soporte-implementacion-sistemas', 'CV - Técnico de Soporte e Implementación de Sistemas', 'cv', '', 'Versión de CV enfocada en Soporte Técnico N1/N2, Despliegue e Implementación de estaciones de trabajo/periféricos, Sistemas POS/SUNAT (Octa Inversiones) y Capacitación de usuarios.', 'private'),
  ('cv-technical-support-l2', 'CV - Technical Support L2', 'cv', '', 'Versión de CV enfocada en Technical Support L2, Azure Virtual Desktop, Active Directory & Entra ID, Microsoft Intune & SCCM, ITSM (Jira, Ivanti) y cumplimiento de SLA.', 'private'),
  ('linkedin-perfil-completo-html', 'Perfil LinkedIn Exportado (Linkedin.html)', 'notes', '', 'Extracción directa de Experiencia (incluyendo EsSalud y BIO/IziPay), Educación (UPC 2025-2028 y SENATI 2021-2024) y 45 Licencias y Certificaciones verificables (Cisco, Microsoft, LinkedIn Learning, PMI, Netzun).', 'private')
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  doc_type = EXCLUDED.doc_type,
  extracted_text = EXCLUDED.extracted_text,
  visibility = EXCLUDED.visibility;
