// =========================================================================
// SANTIAGO BERMÚDEZ — SYSTEMS & AUTOMATION ARCHITECTURE DATA (ES / EN)
// Escalable: agregar un nuevo objeto al array y su carpeta en /workflows/
// =========================================================================

/**
 * @typedef {Object} SystemMetric
 * @property {string} label
 * @property {string} value
 */

/**
 * @typedef {Object} SystemDecision
 * @property {string} title
 * @property {string} desc
 */

/**
 * @typedef {Object} SystemLocaleContent
 * @property {string} name
 * @property {string} category
 * @property {string} impact
 * @property {SystemMetric[]} metrics
 * @property {string} bottleneck
 * @property {string} architectureIntro
 * @property {string[]} branches
 * @property {Object} diagram
 * @property {SystemDecision[]} decisions
 * @property {string} ctaLabel
 */

/**
 * @typedef {Object} SystemProject
 * @property {string} id
 * @property {string} year
 * @property {string} stackSummary
 * @property {string[]} stackBadges
 * @property {string} githubUrl
 * @property {string} [videoUrl]
 * @property {{ es: string, en: string }} [videoCaption]
 * @property {SystemLocaleContent} es
 * @property {SystemLocaleContent} en
 */

/** @type {SystemProject[]} */
const systemsData = [
  {
    id: 'linkedin-editorial-autopilot',
    year: '2026',
    stackSummary: 'n8n · Docker · monday.com · Groq · Buffer',
    stackBadges: [
      'n8n Self-Hosted',
      'Docker Compose',
      'Caddy SSL',
      'Google Cloud',
      'monday.com GraphQL',
      'Groq LLM',
      'Buffer API'
    ],
    githubUrl: 'https://github.com/sabermudez83/portfolio/tree/main/workflows/linkedin-editorial-autopilot',
    videoUrl: '/videos/linkedin-autopilot-demo.mp4',
    videoCaption: {
      es: 'Ejecución real (30s): Cambio de estado a "Aprobado" en monday.com → disparo de webhook en n8n → actualización automática a "Publicado" y posteo en vivo en LinkedIn.',
      en: 'Live execution (30s): Status changed to "Approved" in monday.com → n8n webhook trigger → automatic status update to "Published" and live post on LinkedIn.'
    },
    es: {
      name: 'Autopilot Editorial B2B para LinkedIn',
      category: 'Ingeniería de Procesos & IA',
      impact: 'USD $0/mes · Human-in-the-Loop',
      metrics: [
        { label: 'Infraestructura', value: 'Google Cloud e2-micro + Docker + Caddy (HTTPS)' },
        { label: 'Costo Operativo', value: 'USD $0 / mes (Self-Hosted 24/7)' },
        { label: 'Orquestación & APIs', value: 'n8n · monday.com GraphQL · Groq · Buffer' },
        { label: 'Control Editorial', value: 'Human-in-the-Loop (1 clic en CRM)' }
      ],
      bottleneck:
        'Sostener presencia técnica constante en LinkedIn para un perfil comercial B2B requiere investigar novedades, evitar temas repetidos y redactar borradores con criterio editorial cada semana. Hacerlo manualmente consume horas operativas clave, mientras que las herramientas SaaS de automatización suelen imponer costos fijos mensuales o flujos rígidos sin validación humana.',
      architectureIntro:
        'El sistema conecta una instancia self-hosted de n8n con un tablero de monday.com como centro de control único. Un webhook instantáneo en la columna de estado enruta la ejecución en 3 ramas independientes:',
      branches: [
        'Rama 1 — Cron Lun/Jue + Día 1 y 15: Lee historial vía GraphQL, extrae novedades reales, genera borradores JSON con Groq LLM y crea ítems en revisión.',
        'Rama 2 — Estado Aprobado: Publica el post con tarjeta enriquecida vía Buffer GraphQL API y marca el ítem como publicado.',
        'Rama 3 — Regenerar / On-Demand: Lee notas de feedback para reescribir con Groq o genera un tema nuevo a pedido desde el tablero.'
      ],
      diagram: {
        cronA: 'Cron Lun/Jue + Scraper',
        cronA2: '+ GraphQL Historial',
        cronB: 'Cron Día 1 y 15',
        cronB2: '(Contacto / Agenda)',
        llm: 'Groq LLM',
        llm2: '(JSON + Tono B2B)',
        board: 'Tablero monday.com',
        board2: '(Centro de Control)',
        webhook: 'Webhook Instantáneo por Estado',
        out1Title: 'Aprobado',
        out1Sub: 'Buffer GraphQL → LinkedIn',
        out2Title: 'Regenerar',
        out2Sub: 'Groq + Notas Feedback',
        out3Title: 'Generar',
        out3Sub: 'On-Demand desde CRM'
      },
      decisions: [
        {
          title: 'Infraestructura $0/mes',
          desc: 'Despliegue self-hosted 24/7 en Google Cloud (e2-micro, Ubuntu 24.04, 2GB Swap) con Docker Compose y proxy inverso Caddy para certificados SSL automáticos y webhooks instantáneos sin pagar licencias cloud.'
        },
        {
          title: 'Publicación sin fricción de API',
          desc: 'Uso de Buffer GraphQL API (createPost con linkAttachment) para publicar tarjetas enriquecidas en LinkedIn evitando la verificación corporativa de aplicaciones en LinkedIn Developers.'
        },
        {
          title: 'Prevención de duplicados y control en CRM',
          desc: 'Lectura previa del historial del tablero vía GraphQL de monday.com antes de generar nuevos borradores, permitiendo aprobar, pedir reescrituras con notas o disparar temas a pedido sin salir del tablero diario.'
        }
      ],
      ctaLabel: 'ver workflow y documentación en github ↗'
    },
    en: {
      name: 'B2B LinkedIn Editorial Autopilot',
      category: 'Process Engineering & AI',
      impact: 'USD $0/month · Human-in-the-Loop',
      metrics: [
        { label: 'Infrastructure', value: 'Google Cloud e2-micro + Docker + Caddy (HTTPS)' },
        { label: 'Operating Cost', value: 'USD $0 / month (Self-Hosted 24/7)' },
        { label: 'Orchestration & APIs', value: 'n8n · monday.com GraphQL · Groq · Buffer' },
        { label: 'Editorial Control', value: 'Human-in-the-Loop (1-click in CRM)' }
      ],
      bottleneck:
        'Maintaining a consistent technical presence on LinkedIn for a B2B commercial profile requires weekly research, topic deduplication, and editorial copywriting. Manual execution drains valuable operational hours, while commercial SaaS tools introduce recurring licensing costs and rigid workflows without human review.',
      architectureIntro:
        'The system connects a self-hosted n8n instance with a monday.com board acting as the single operational control center. An instant status-column webhook routes execution into 3 independent branches:',
      branches: [
        'Branch 1 — Mon/Thu + 1st & 15th Cron: Queries board history via GraphQL, scrapes fresh updates, generates structured JSON drafts via Groq LLM, and queues items for review.',
        'Branch 2 — Approved Status: Publishes the post with a rich link card through Buffer GraphQL API and marks the item as published.',
        'Branch 3 — Regenerate / On-Demand: Reads feedback notes to rewrite with Groq or generates a new draft on demand straight from the board.'
      ],
      diagram: {
        cronA: 'Mon/Thu Cron + Scraper',
        cronA2: '+ GraphQL History',
        cronB: '1st & 15th Cron',
        cronB2: '(Direct Contact)',
        llm: 'Groq LLM',
        llm2: '(JSON + B2B Tone)',
        board: 'monday.com Board',
        board2: '(Control Center)',
        webhook: 'Instant Status Webhook',
        out1Title: 'Approved',
        out1Sub: 'Buffer GraphQL → LinkedIn',
        out2Title: 'Regenerate',
        out2Sub: 'Groq + Feedback Notes',
        out3Title: 'Generate',
        out3Sub: 'On-Demand from CRM'
      },
      decisions: [
        {
          title: '$0/month Infrastructure',
          desc: '24/7 self-hosted deployment on Google Cloud (e2-micro, Ubuntu 24.04, 2GB Swap) with Docker Compose and Caddy reverse proxy for automatic SSL certificates and instant webhooks with zero cloud licensing fees.'
        },
        {
          title: 'Frictionless Publishing API',
          desc: 'Leverages Buffer GraphQL API (createPost with linkAttachment) to publish rich LinkedIn link cards, bypassing LinkedIn Developers corporate app verification.'
        },
        {
          title: 'Deduplication & CRM Control',
          desc: 'Queries recent board history via monday.com GraphQL before generating new drafts, enabling one-click approvals, feedback-driven rewrites, or on-demand topics inside the daily board.'
        }
      ],
      ctaLabel: 'view workflow & docs on github ↗'
    }
  }
];

if (typeof window !== 'undefined') {
  window.portfolioSystems = systemsData;
}
