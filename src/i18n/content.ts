import type { Lang } from '../store/usePortfolioStore'

/** The six places that can be explored in the 3D island. */
export type ZoneId = 'incidents' | 'procurement' | 'records' | 'habits' | 'ai-lab' | 'portal'

export const GITHUB_URL = 'https://github.com/TenMM2'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/sa%C3%BAl-l%C3%A1zaro-casterad-349266211/'
/** Assembled on demand so the full address is not a literal in the bundle. */
export const emailAddress = () => ['saullazarocasterad', 'gmail.com'].join(String.fromCharCode(64))

export interface Metric {
  value: string
  label: string
  detail: string
}

export interface ExperienceEntry {
  role: string
  organization: string
  period: string
  highlights: string[]
}

export interface EducationEntry {
  degree: string
  institution: string
  period: string
}

export type PreviewName = 'incidents' | 'procurement' | 'records' | 'habits'

export interface Project {
  /** Base name of the preview and its depth map in `public/projects/`. */
  preview: PreviewName
  /** True when the preview is an illustrative mock-up rather than the real interface. */
  mockup: boolean
  previewAlt: string
  title: string
  category: string
  impact: string
  description: string
  stack: string[]
  /** `null` for private or internal work with no public link. */
  link: { href: string } | null
}

export interface WorkflowStep {
  title: string
  description: string
}

export interface Content {
  newTab: string
  nav: {
    label: string
    experience: string
    projects: string
    workflow: string
    education: string
    contact: string
    languageToggle: string
    switchToLight: string
    switchToDark: string
    workspace: string
    skipToContent: string
  }
  hero: {
    eyebrow: string
    title: string
    description: string
    primaryCta: string
    secondaryCta: string
  }
  metricsTitle: string
  metrics: [Metric, Metric, Metric]
  experience: { title: string; entries: [ExperienceEntry, ExperienceEntry, ExperienceEntry] }
  education: { title: string; entries: EducationEntry[] }
  projects: {
    title: string
    viewRepository: string
    viewProfile: string
    privateBadge: string
    items: [Project, Project, Project, Project]
  }
  workflow: {
    title: string
    intro: string
    steps: [WorkflowStep, WorkflowStep, WorkflowStep]
  }
  footer: { title: string; email: string; copy: string; copied: string }
  showcase: {
    status: string
    localTime: string
    teaserKicker: string
    teaserTitle: string
    teaserText: string
    teaserCta: string
    screenshot: string
    mockup: string
    stepOutputs: [string, string, string]
    footerLead: string
    downloadCv: string
  }
  workspace: {
    title: string
    exit: string
    loading: string
    unavailable: string
    reload: string
    unavailableDetail: string
    discovered: string
    hint: string
    hintTouch: string
    teleportLabel: string
    close: string
    zones: Record<ZoneId, string>
  }
}

const stacks = {
  incidents: ['TypeScript', 'React', 'Next.js', 'Supabase', 'Vitest', 'Playwright'],
  procurement: ['TypeScript', 'React', 'PostgreSQL', 'REST APIs', 'PWA'],
  records: ['JavaScript', 'Firebase', 'Cloud Functions', 'Vite', 'Playwright'],
  habits: ['React', 'TypeScript', 'Electron', 'PWA', 'Tailwind CSS'],
}

const links = {
  incidents: { href: `${GITHUB_URL}/incidencias-app` },
  procurement: { href: GITHUB_URL },
  records: null,
  habits: { href: `${GITHUB_URL}/habit-workspace` },
}

const en: Content = {
  newTab: '(opens in a new tab)',
  nav: {
    label: 'Main',
    experience: 'Experience',
    education: 'Education',
    projects: 'Projects',
    workflow: 'Workflow',
    contact: 'Contact',
    languageToggle: 'Cambiar a español',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    workspace: '3D Workspace',
    skipToContent: 'Skip to content',
  },
  hero: {
    eyebrow: 'Full-Stack Developer & AI Automation Engineer',
    title: 'Internal platforms that teams can rely on.',
    description:
      'I design and build internal production platforms and automated data pipelines, backed by test-driven engineering so that every release can be verified.',
    primaryCta: 'View selected projects',
    secondaryCta: 'GitHub profile',
  },
  metricsTitle: 'Key metrics',
  metrics: [
    {
      value: '1,047+',
      label: 'Automated Tests',
      detail: '841 unit and 206 end-to-end tests on the incident platform',
    },
    {
      value: '1,248',
      label: 'Records Automated',
      detail: 'Pupil records compiled by script into an official statistical return',
    },
    {
      value: '3',
      label: 'Delivery Targets',
      detail: 'Web, PWA and desktop builds of HabitWorkspace',
    },
  ],
  experience: {
    title: 'Experience',
    entries: [
      {
        role: 'Full-Stack Developer & Automation Engineer',
        organization: 'International Education Institution (Spain)',
        period: '2026 – Present',
        highlights: [
          'Bilingual academic records and certificates, integrating iSAMS, Unifrog, CIE and Edexcel data.',
          'Multi-currency (EUR, GBP, USD) procurement and approval platform.',
          'Automated financial and statistical reporting with Google Apps Script and SQL.',
        ],
      },
      {
        role: 'Deskside Support Engineer I',
        organization: 'Grupo Solutio',
        period: 'Jul 2025 – Sep 2026',
        highlights: [
          'On-site user support and incident diagnosis at client premises, including the deployment of hybrid devices for the Renove refresh project.',
          'Incident management with the GLPI and Faro ticketing systems.',
          'Active Directory, VPN, 2FA, Office 365, OneDrive, and network cabling and patching.',
        ],
      },
      {
        role: 'Full-Stack & AI Systems Builder',
        organization: 'Independent & Open Source (GitHub: TenMM2)',
        period: '2024 – Present',
        highlights: [
          'Incident management application deployed on Vercel, covered by 841 unit and 206 end-to-end tests.',
          'Cross-platform applications delivered as web, PWA and Electron builds.',
        ],
      },
    ],
  },
  education: {
    title: 'Education',
    entries: [
      {
        degree: 'Higher Vocational Degree (CFGS) in Web Application Development (DAW)',
        institution: 'IES Europa',
        period: 'Sep 2023 – Jun 2025',
      },
      {
        degree: 'Intermediate Vocational Degree (CFGM) in Microcomputer Systems and Networks (SMR)',
        institution: 'CCC Centro de Estudios Profesionales',
        period: '2021 – 2023',
      },
    ],
  },
  projects: {
    title: 'Selected projects',
    viewRepository: 'View repository',
    viewProfile: 'GitHub profile',
    privateBadge: 'Private / Internal',
    items: [
      {
        title: 'Incident Management & SLA Platform',
        category: 'IT Operations',
        impact: '1,047 automated tests',
        description:
          'Helpdesk for logging and tracking incidents against service levels, built with a three-agent Claude Code team and verified with unit and browser tests.',
        stack: stacks.incidents,
        preview: 'incidents',
        mockup: false,
        previewAlt: 'Incident list with status, priority and assignee columns, showing invented tickets',
        link: links.incidents,
      },
      {
        title: 'Multi-Division Procurement & Budget Engine',
        category: 'Financial Operations',
        impact: '3 currencies: EUR, GBP, USD',
        description:
          'Budgets, purchase orders and invoices with role-based approvals and business rules enforced in the database.',
        stack: stacks.procurement,
        preview: 'procurement',
        mockup: true,
        previewAlt: 'Mock-up of a budget dashboard with divisions, purchase orders and approval states',
        link: links.procurement,
      },
      {
        title: 'Academic Records & Bilingual Certification System',
        category: 'Education Data',
        impact: '10 years of grade history',
        description:
          'Brings pupil academic records together from the school information system and produces bilingual certificates, with role-based access.',
        stack: stacks.records,
        preview: 'records',
        mockup: true,
        previewAlt: 'Mock-up of an academic records table beside a bilingual certificate preview',
        link: links.records,
      },
      {
        title: 'HabitWorkspace Cross-Platform Suite',
        category: 'Productivity',
        impact: 'Web, PWA and desktop',
        description:
          'Local-first habit tracking workspace with offline support, an AI assistant and a Windows desktop build.',
        stack: stacks.habits,
        preview: 'habits',
        mockup: false,
        previewAlt: 'HabitWorkspace dashboard with streak, completion figures and a 14-day chart in demo mode',
        link: links.habits,
      },
    ],
  },
  workflow: {
    title: 'AI-native engineering workflow',
    intro: 'AI agents accelerate delivery; specifications and tests decide what ships.',
    steps: [
      {
        title: 'Architecture Spec',
        description: 'Define scope, data model, access rules and acceptance criteria before any code is written.',
      },
      {
        title: 'Multi-Agent Execution',
        description: 'Specialised agents implement and review work in separate roles against that specification.',
      },
      {
        title: 'Automated Verification',
        description: 'Type checks, linting, unit and end-to-end tests confirm behaviour before release.',
      },
    ],
  },
  footer: {
    title: 'Contact',
    email: 'Email',
    copy: 'Copy email',
    copied: 'Email copied',
  },
  showcase: {
    status: 'Available for Full-Stack & AI Automation roles',
    localTime: 'Spain',
    teaserKicker: 'Playable',
    teaserTitle: 'Explore the 3D island',
    teaserText: 'Drive an explorer bot to six stations: four projects, an AI lab and a contact portal.',
    teaserCta: 'Launch the island',
    screenshot: 'Real interface · demo data',
    mockup: 'Illustrative mock-up · synthetic data',
    stepOutputs: ['spec · data model · acceptance criteria', 'implement · review · separate roles', 'types · lint · unit · end-to-end'],
    downloadCv: 'Download CV',
    footerLead: 'Have an internal process that deserves better software?',
  },
  workspace: {
    title: '3D Workspace',
    exit: '2D Executive View',
    loading: 'Loading 3D workspace…',
    unavailable: '3D view unavailable',
    reload: 'Reload page',
    unavailableDetail:
      'This device or browser could not start the 3D scene. All content is available in the standard view.',
    discovered: 'Discovered',
    hint: 'WASD / Arrows or Click to move · Drag to look around',
    hintTouch: 'Tap to move · Drag to look around',
    teleportLabel: 'Teleport to a zone',
    close: 'Close panel',
    zones: {
      incidents: 'Incidents',
      procurement: 'Procurement',
      records: 'Records',
      habits: 'HabitWorkspace',
      'ai-lab': 'AI Lab',
      portal: 'Profile & Contact',
    },
  },
}

const es: Content = {
  newTab: '(se abre en una pestaña nueva)',
  nav: {
    label: 'Principal',
    experience: 'Experiencia',
    education: 'Formación',
    projects: 'Proyectos',
    workflow: 'Metodología',
    contact: 'Contacto',
    languageToggle: 'Switch to English',
    switchToLight: 'Cambiar al tema claro',
    switchToDark: 'Cambiar al tema oscuro',
    workspace: 'Espacio 3D',
    skipToContent: 'Saltar al contenido',
  },
  hero: {
    eyebrow: 'Desarrollador Full-Stack e Ingeniero de Automatización con IA',
    title: 'Plataformas internas en las que los equipos pueden confiar.',
    description:
      'Diseño y desarrollo plataformas internas en producción y flujos de datos automatizados, respaldados por ingeniería basada en pruebas para que cada entrega se pueda verificar.',
    primaryCta: 'Ver proyectos destacados',
    secondaryCta: 'Perfil de GitHub',
  },
  metricsTitle: 'Cifras clave',
  metrics: [
    {
      value: '1.047+',
      label: 'Pruebas automatizadas',
      detail: '841 unitarias y 206 de extremo a extremo en la plataforma de incidencias',
    },
    {
      value: '1.248',
      label: 'Registros automatizados',
      detail: 'Fichas de alumnado volcadas por script en un cuestionario estadístico oficial',
    },
    {
      value: '3',
      label: 'Plataformas de entrega',
      detail: 'Versiones web, PWA y de escritorio de HabitWorkspace',
    },
  ],
  experience: {
    title: 'Experiencia',
    entries: [
      {
        role: 'Desarrollador Full-Stack e Ingeniero de Automatización',
        organization: 'Institución educativa internacional (España)',
        period: '2026 – Actualidad',
        highlights: [
          'Expedientes académicos y certificados bilingües con integración de datos de iSAMS, Unifrog, CIE y Edexcel.',
          'Plataforma de compras y aprobaciones en varias divisas (EUR, GBP, USD).',
          'Informes financieros y estadísticos automatizados con Google Apps Script y SQL.',
        ],
      },
      {
        role: 'Deskside Support Engineer I',
        organization: 'Grupo Solutio',
        period: 'Jul. 2025 – sept. 2026',
        highlights: [
          'Soporte presencial a usuarios en las sedes del cliente y diagnóstico de incidencias, con despliegue de equipos híbridos en el Proyecto Renove.',
          'Gestión de incidencias con los sistemas de tickets GLPI y Faro.',
          'Active Directory, VPN, 2FA, Office 365, OneDrive, y cableado y parcheado de red.',
        ],
      },
      {
        role: 'Desarrollador de sistemas Full-Stack e IA',
        organization: 'Proyectos independientes y código abierto (GitHub: TenMM2)',
        period: '2024 – Actualidad',
        highlights: [
          'Aplicación de gestión de incidencias desplegada en Vercel, cubierta por 841 pruebas unitarias y 206 de extremo a extremo.',
          'Aplicaciones multiplataforma entregadas como web, PWA y escritorio con Electron.',
        ],
      },
    ],
  },
  education: {
    title: 'Formación',
    entries: [
      {
        degree: 'Ciclo Formativo de Grado Superior (CFGS) en Desarrollo de Aplicaciones Web (DAW)',
        institution: 'IES Europa',
        period: 'sept. 2023 – jun. 2025',
      },
      {
        degree: 'Ciclo Formativo de Grado Medio (CFGM) en Sistemas Microinformáticos y Redes (SMR)',
        institution: 'CCC Centro de Estudios Profesionales',
        period: '2021 – 2023',
      },
    ],
  },
  projects: {
    title: 'Proyectos destacados',
    viewRepository: 'Ver repositorio',
    viewProfile: 'Perfil de GitHub',
    privateBadge: 'Privado / Interno',
    items: [
      {
        title: 'Plataforma de gestión de incidencias y SLA',
        category: 'Operaciones de TI',
        impact: '1.047 pruebas automatizadas',
        description:
          'Mesa de ayuda para registrar y seguir incidencias según niveles de servicio, construida con un equipo de tres agentes de Claude Code y verificada con pruebas unitarias y de navegador.',
        stack: stacks.incidents,
        preview: 'incidents',
        mockup: false,
        previewAlt: 'Lista de incidencias con estado, prioridad y asignación, con tickets inventados',
        link: links.incidents,
      },
      {
        title: 'Motor de compras y presupuestos multidivisión',
        category: 'Operaciones financieras',
        impact: '3 divisas: EUR, GBP, USD',
        description:
          'Presupuestos, pedidos y facturas con aprobaciones por rol y reglas de negocio aplicadas en la base de datos.',
        stack: stacks.procurement,
        preview: 'procurement',
        mockup: true,
        previewAlt: 'Maqueta de un panel de presupuestos con divisiones, pedidos y estados de aprobación',
        link: links.procurement,
      },
      {
        title: 'Sistema de expedientes académicos y certificación bilingüe',
        category: 'Datos educativos',
        impact: '10 años de historial de notas',
        description:
          'Reúne los expedientes del alumnado desde el sistema de gestión del centro y genera certificados bilingües, con acceso por roles.',
        stack: stacks.records,
        preview: 'records',
        mockup: true,
        previewAlt: 'Maqueta de una tabla de expedientes junto a la vista previa de un certificado bilingüe',
        link: links.records,
      },
      {
        title: 'Suite multiplataforma HabitWorkspace',
        category: 'Productividad',
        impact: 'Web, PWA y escritorio',
        description:
          'Espacio de seguimiento de hábitos con datos locales, funcionamiento sin conexión, asistente de IA y versión de escritorio para Windows.',
        stack: stacks.habits,
        preview: 'habits',
        mockup: false,
        previewAlt: 'Panel de HabitWorkspace en modo demo con racha, cumplimiento y gráfico de 14 días',
        link: links.habits,
      },
    ],
  },
  workflow: {
    title: 'Metodología de ingeniería nativa en IA',
    intro: 'Los agentes de IA aceleran la entrega; las especificaciones y las pruebas deciden qué se publica.',
    steps: [
      {
        title: 'Especificación de arquitectura',
        description: 'Definir alcance, modelo de datos, permisos y criterios de aceptación antes de escribir código.',
      },
      {
        title: 'Ejecución multiagente',
        description: 'Agentes especializados implementan y revisan con roles separados según esa especificación.',
      },
      {
        title: 'Verificación automatizada',
        description: 'Tipado, análisis estático y pruebas unitarias y de extremo a extremo confirman el comportamiento antes de publicar.',
      },
    ],
  },
  footer: {
    title: 'Contacto',
    email: 'Correo',
    copy: 'Copiar correo',
    copied: 'Correo copiado',
  },
  showcase: {
    status: 'Disponible para roles Full-Stack y Automatización con IA',
    localTime: 'España',
    teaserKicker: 'Jugable',
    teaserTitle: 'Explora la isla 3D',
    teaserText: 'Conduce un robot explorador a seis estaciones: cuatro proyectos, un laboratorio de IA y un portal de contacto.',
    teaserCta: 'Entrar en la isla',
    screenshot: 'Interfaz real · datos de demostración',
    mockup: 'Maqueta ilustrativa · datos sintéticos',
    stepOutputs: ['especificación · modelo de datos · criterios', 'implementar · revisar · roles separados', 'tipos · lint · unitarias · extremo a extremo'],
    downloadCv: 'Descargar CV',
    footerLead: '¿Tienes un proceso interno que merece mejor software?',
  },
  workspace: {
    title: 'Espacio 3D',
    exit: 'Vista ejecutiva 2D',
    loading: 'Cargando el espacio 3D…',
    unavailable: 'Vista 3D no disponible',
    reload: 'Recargar la página',
    unavailableDetail:
      'Este dispositivo o navegador no ha podido iniciar la escena 3D. Todo el contenido está disponible en la vista estándar.',
    discovered: 'Descubierto',
    hint: 'WASD / Flechas o clic para moverte · Arrastra para mirar',
    hintTouch: 'Toca para moverte · Arrastra para mirar',
    teleportLabel: 'Teletransporte a una zona',
    close: 'Cerrar panel',
    zones: {
      incidents: 'Incidencias',
      procurement: 'Compras',
      records: 'Expedientes',
      habits: 'HabitWorkspace',
      'ai-lab': 'Laboratorio IA',
      portal: 'Perfil y contacto',
    },
  },
}

export const content: Record<Lang, Content> = { en, es }
