export type Lang = "en" | "es";

type Stat = { value: string; label: string };
type Meta = { label: string; value: string };
type Case = {
  id: string;
  kind: string;
  title: string;
  summary: string;
  points: string[];
  meta: Meta[];
  stack: string[];
  links?: { label: string; href: string }[];
};
type Earlier = { name: string; note: string; href: string };

export type Copy = {
  htmlLang: string;
  title: string;
  description: string;
  nav: { work: string; services: string; stack: string; about: string; contact: string };
  switchLabel: string;
  switchHref: string;
  role: string;
  location: string;
  lead: string;
  available: string;
  ctaPrimary: string;
  ctaSecondary: string;
  stats: Stat[];
  workTitle: string;
  workIntro: string;
  cases: Case[];
  openSourceTitle: string;
  openSource: Earlier[];
  earlierTitle: string;
  earlier: Earlier[];
  servicesTitle: string;
  servicesIntro: string;
  services: { title: string; body: string }[];
  stackTitle: string;
  stack: { group: string; items: string[] }[];
  aboutTitle: string;
  about: string[];
  contactTitle: string;
  contactBody: string;
  emailLabel: string;
  copied: string;
  cv: string;
  footer: string;
};

const stackPlatform = ["Next.js 16", "React 19", "Mantine", "NestJS 11", "MongoDB", "Socket.io", "OpenAI · Gemini", "Railway"];
const stackCrm = ["Next.js 16", "Tailwind 4", "NestJS 11", "Prisma", "PostgreSQL", "Redis · BullMQ", "Meta Graph API", "Vercel · Railway"];
const stackCms = ["Payload CMS", "Next.js", "PostgreSQL", "libphonenumber", "Vercel · Railway"];

const github = "https://github.com/adibzr";

export const links = {
  github,
  linkedin: "https://www.linkedin.com/in/adib-raed/",
  cv: {
    en: "https://drive.google.com/file/d/1nPabCZ0Skj-dRM6Qxz5u5bWSIilKELcD/view?usp=drive_link",
    es: "https://drive.google.com/file/d/1Sb0O26QPfC-5WsaPGcGUCVxHRiA5xM05/view?usp=drive_link",
  },
  email: ["adibraed1", "gmail.com"] as const,
};

const openSourceEn: Earlier[] = [
  {
    name: "kommo-chat-scrapper",
    note: "Pulls WhatsApp conversations out of Kommo into PostgreSQL, flags bot replies and builds response-time analytics.",
    href: `${github}/kommo-chat-scrapper`,
  },
  {
    name: "kommo-crm-audit",
    note: "Audit framework for Kommo accounts: pipeline and field documentation, salesbot validation, a checklist for ongoing support.",
    href: `${github}/kommo-crm-audit`,
  },
];

const openSourceEs: Earlier[] = [
  {
    name: "kommo-chat-scrapper",
    note: "Extrae las conversaciones de WhatsApp de Kommo a PostgreSQL, marca las respuestas de bots y arma métricas de tiempo de respuesta.",
    href: `${github}/kommo-chat-scrapper`,
  },
  {
    name: "kommo-crm-audit",
    note: "Marco de auditoría para cuentas de Kommo: documentación de embudos y campos, validación de salesbots y un checklist de soporte.",
    href: `${github}/kommo-crm-audit`,
  },
];

export const copy: Record<Lang, Copy> = {
  en: {
    htmlLang: "en",
    title: "Adib Raed, AI implementation engineer",
    description:
      "I implement AI inside CRMs: agents that answer leads on WhatsApp, fill in the record, score the deal and call the customer. Kommo, HubSpot, respond.io.",
    nav: { work: "Work", services: "Hire me", stack: "Stack", about: "About", contact: "Contact" },
    switchLabel: "ES",
    switchHref: "/es/",
    role: "Fullstack engineer",
    location: "Buenos Aires, Argentina · UTC−3",
    lead:
      "Since February 2026 I've been the main developer of a multi-tenant AI sales platform: agents that answer leads on WhatsApp, qualify them, book the meeting and write everything back into the company's CRM.",
    available: "Open to full-time roles and freelance projects",
    ctaPrimary: "See the work",
    ctaSecondary: "Get in touch",
    stats: [
      { value: "2,300+", label: "commits on one production SaaS in ten months" },
      { value: "88", label: "backend modules, most of them mine end to end" },
      { value: "15", label: "CRMs, channels and stores the agents read from and write to" },
      { value: "8", label: "kinds of AI agent running on one shared engine" },
    ],
    workTitle: "Selected work",
    workIntro:
      "Client and employer names are left out on purpose. The systems are real and in production; I'm happy to walk through any of them on a call.",
    cases: [
      {
        id: "platform",
        kind: "Multi-tenant SaaS · in production",
        title: "AI sales platform",
        summary:
          "Companies connect their CRM and their WhatsApp line. From then on, AI agents pick up every new lead, ask the qualifying questions, follow up when the lead goes quiet and hand the chat to a salesperson the moment there's buying intent. The same platform fills CRM fields from the conversation, scores leads, reports closed sales back to Meta so ad spend optimizes on revenue, and places outbound AI voice calls.",
        points: [
          "Designed the tenant model: every query scoped from the JWT, stored credentials encrypted with AES-256, per-tenant token metering with quota alerts by email and in-app.",
          "Built one shared agent engine with tools every agent inherits (CRM reads and writes, calendar booking, vector search over each client's knowledge base), so a new agent type is configuration plus a prompt instead of a new service.",
          "Wrote the connectors for Kommo, HubSpot, Salesforce, Pipedrive, GoHighLevel, respond.io, Shopify, WooCommerce, MercadoLibre, Google Ads, the WhatsApp Cloud API and Meta's Conversions and Lead Ads APIs.",
          "Cut and verify the releases myself: version bump, staging, production on Railway, then a check against live traffic.",
        ],
        meta: [
          { label: "Role", value: "Lead developer" },
          { label: "Share", value: "≈ 90% of commits" },
          { label: "Since", value: "Feb 2026" },
          { label: "Users", value: "Sales teams in Argentina" },
        ],
        stack: stackPlatform,
      },
      {
        id: "crm",
        kind: "Conversational CRM · two-person team",
        title: "WhatsApp-first CRM",
        summary:
          "A CRM built around a shared inbox for WhatsApp, Instagram and Messenger, sold to clinics and car dealerships that were outgrowing their current tools. I work on it with one other developer, each with our own ticket range and a review step before anything merges.",
        points: [
          "Took the company's Meta app through business verification, Tech Provider onboarding and App Review, so customers can connect their own WhatsApp number from inside the CRM with Embedded Signup instead of a support ticket.",
          "Built inbox compose and message actions, the kanban pipeline with filters, first-contact flows and WhatsApp template management.",
          "Wrote the bridge that lets the AI platform above drive conversations inside this CRM through its public API.",
        ],
        meta: [
          { label: "Role", value: "Developer" },
          { label: "Team", value: "2 engineers" },
          { label: "Since", value: "Sep 2026" },
          { label: "Infra", value: "3 services, one image" },
        ],
        stack: stackCrm,
      },
      {
        id: "cms",
        kind: "Content platform · 10+ sites",
        title: "Multi-site CMS and landing pages",
        summary:
          "One Payload CMS instance feeds the agency's main site and every product landing: per-site SEO pages, blog posts, drafts and live preview behind a single admin. Adding a site is one registry entry and a deploy.",
        points: [
          "Split the CMS out of a monorepo into its own service without losing commit history, the database or the media volume.",
          "Shipped more than ten Next.js and static landings. Their lead forms validate phone numbers to E.164 with a country picker and push the lead straight into the CRM, where the AI agent writes to it within seconds.",
          "Contact details on every page ship obfuscated, checked against the production build.",
        ],
        meta: [
          { label: "Role", value: "Sole developer" },
          { label: "Sites", value: "10+" },
          { label: "Locales", value: "es · en · pt" },
        ],
        stack: stackCms,
      },
    ],
    openSourceTitle: "Open source",
    openSource: openSourceEn,
    earlierTitle: "Earlier",
    earlier: [
      {
        name: "Barbershop",
        note: "Team e-commerce from bootcamp: bookings, cart, payments, admin panel. React, Redux Toolkit, Express, MongoDB.",
        href: `${github}/barbershop-front`,
      },
      {
        name: "Elea Chat",
        note: "First freelance job: the front end for an AI chat product, built for a design studio.",
        href: `${github}/elea`,
      },
      {
        name: "Expenses Tracker",
        note: "Solo full-stack app with persistence without login. TypeScript, React, Material UI, Express.",
        href: `${github}/expences_tracker`,
      },
    ],
    servicesTitle: "Hire me for",
    servicesIntro:
      "Freelance work I take on, for sales teams that already run on a CRM and want AI working inside it.",
    services: [
      {
        title: "AI agents on WhatsApp",
        body: "Agents that qualify, follow up and book meetings, connected to Kommo, HubSpot or respond.io, with a clean handoff to your people.",
      },
      {
        title: "AI inside your CRM",
        body: "Fields that fill themselves from the chat, lead scoring, and a review of every conversation so supervisors stop sampling at random.",
      },
      {
        title: "CRM integrations",
        body: "Webhooks, two-way syncs, custom fields filled from conversations, Meta Conversions API so your ads optimize on closed deals.",
      },
      {
        title: "Landing pages that sell",
        body: "Fast Next.js or static pages whose forms put a validated lead into your CRM within seconds.",
      },

    ],
    stackTitle: "What I work with",
    stack: [
      { group: "AI", items: ["OpenAI", "Gemini", "Tool-calling agents", "RAG", "Voice agents over SIP", "ElevenLabs"] },
      { group: "Front end", items: ["TypeScript", "React 19", "Next.js 16", "Mantine", "Tailwind"] },
      { group: "Back end", items: ["Node.js", "NestJS", "Express", "Prisma", "Mongoose", "BullMQ", "Socket.io"] },
      { group: "Data", items: ["MongoDB", "PostgreSQL", "Redis", "Vector search"] },
      { group: "Platforms", items: ["WhatsApp Cloud API", "Meta Graph API", "Kommo", "HubSpot", "respond.io"] },
      { group: "Ops", items: ["Railway", "Vercel", "Cloudflare", "Docker", "Linux"] },
    ],
    aboutTitle: "About",
    about: [
      "I was born in Argentina and spent most of my childhood in Miami, so I work in English and Spanish without switching gears. I started programming at 16 by modding games I liked.",
      "I did two years of software engineering at UBA and two more at UADE, then a full-stack bootcamp at Henry. Since then I've moved from building practice apps to running production systems that real sales teams depend on every morning.",
      "I do my best work when I own a system end to end, from the data model and the deploy to reading production logs when something breaks and talking to the client about what to build next.",
    ],
    contactTitle: "Let's talk",
    contactBody:
      "Tell me what you're building or what's broken. I answer within a day, in English or Spanish.",
    emailLabel: "Copy email",
    copied: "Copied",
    cv: "CV (PDF)",
    footer: "Built with Astro. No trackers, no cookies.",
  },
  es: {
    htmlLang: "es",
    title: "Adib Raed, implementación de IA en CRMs",
    description:
      "Implemento IA dentro de CRMs: agentes que atienden leads por WhatsApp, completan la ficha, puntúan la oportunidad y llaman al cliente. Kommo, HubSpot, respond.io.",
    nav: { work: "Trabajo", services: "Servicios", stack: "Stack", about: "Sobre mí", contact: "Contacto" },
    switchLabel: "EN",
    switchHref: "/",
    role: "Desarrollador fullstack",
    location: "Buenos Aires, Argentina · UTC−3",
    lead:
      "Desde febrero de 2026 soy el desarrollador principal de una plataforma de ventas con IA multi-tenant: agentes que atienden leads por WhatsApp, los califican, agendan la reunión y dejan todo cargado en el CRM de la empresa.",
    available: "Disponible para posiciones full-time y proyectos freelance",
    ctaPrimary: "Ver el trabajo",
    ctaSecondary: "Escribime",
    stats: [
      { value: "2.300+", label: "commits en un SaaS en producción en diez meses" },
      { value: "88", label: "módulos de backend, la mayoría míos de punta a punta" },
      { value: "15", label: "CRMs, canales y tiendas donde los agentes leen y escriben" },
      { value: "8", label: "tipos de agente de IA sobre un mismo motor" },
    ],
    workTitle: "Trabajo seleccionado",
    workIntro:
      "Los nombres de clientes y empleadores quedan afuera a propósito. Los sistemas son reales y están en producción; con gusto los recorro en una llamada.",
    cases: [
      {
        id: "platform",
        kind: "SaaS multi-tenant · en producción",
        title: "Plataforma de ventas con IA",
        summary:
          "Las empresas conectan su CRM y su línea de WhatsApp. A partir de ahí, agentes de IA toman cada lead nuevo, hacen las preguntas de calificación, retoman la conversación cuando el lead se enfría y pasan el chat a un vendedor apenas hay intención de compra. La misma plataforma completa campos del CRM desde la conversación, puntúa leads, informa las ventas cerradas a Meta para que la pauta optimice sobre facturación y hace llamadas salientes con voz de IA.",
        points: [
          "Diseñé el modelo de tenants: cada consulta acotada desde el JWT, credenciales guardadas con AES-256, medición de tokens por cliente con alertas de cuota por mail y dentro de la app.",
          "Armé un motor de agentes compartido con herramientas que todos heredan (lectura y escritura en el CRM, agenda, búsqueda vectorial sobre la base de conocimiento de cada cliente). Un tipo de agente nuevo es configuración y un prompt, no un servicio nuevo.",
          "Escribí los conectores con Kommo, HubSpot, Salesforce, Pipedrive, GoHighLevel, respond.io, Shopify, WooCommerce, MercadoLibre, Google Ads, la API de WhatsApp Cloud y las APIs de Conversiones y Lead Ads de Meta.",
          "Corto y verifico los releases yo: subida de versión, staging, producción en Railway y control contra tráfico real.",
        ],
        meta: [
          { label: "Rol", value: "Desarrollador principal" },
          { label: "Aporte", value: "≈ 90% de los commits" },
          { label: "Desde", value: "Feb 2026" },
          { label: "Usuarios", value: "Equipos de venta en Argentina" },
        ],
        stack: stackPlatform,
      },
      {
        id: "crm",
        kind: "CRM conversacional · equipo de dos",
        title: "CRM centrado en WhatsApp",
        summary:
          "Un CRM armado alrededor de una bandeja compartida para WhatsApp, Instagram y Messenger, que se vende a clínicas y concesionarias que ya no entran en sus herramientas actuales. Lo desarrollo con otro programador, cada uno con su rango de tickets y revisión antes de mergear.",
        points: [
          "Llevé la app de Meta de la empresa por la verificación del negocio, el alta como Tech Provider y el App Review, para que cada cliente conecte su propio número de WhatsApp desde el CRM con Embedded Signup, sin pasar por soporte.",
          "Construí la redacción y las acciones sobre mensajes en la bandeja, el embudo kanban con filtros, los flujos de primer contacto y la gestión de plantillas de WhatsApp.",
          "Escribí el puente para que la plataforma de IA de arriba maneje conversaciones dentro de este CRM por su API pública.",
        ],
        meta: [
          { label: "Rol", value: "Desarrollador" },
          { label: "Equipo", value: "2 personas" },
          { label: "Desde", value: "Sep 2026" },
          { label: "Infra", value: "3 servicios, una imagen" },
        ],
        stack: stackCrm,
      },
      {
        id: "cms",
        kind: "Plataforma de contenido · 10+ sitios",
        title: "CMS multi-sitio y landings",
        summary:
          "Una sola instancia de Payload CMS alimenta el sitio principal de la agencia y cada landing de producto: páginas SEO por sitio, blog, borradores y vista previa en vivo desde un único panel. Sumar un sitio es una entrada en un registro y un deploy.",
        points: [
          "Separé el CMS de un monorepo a su propio servicio sin perder el historial de commits, la base ni el volumen de medios.",
          "Publiqué más de diez landings en Next.js y HTML estático. Sus formularios validan el teléfono a E.164 con selector de país y mandan el lead directo al CRM, donde el agente de IA le escribe en segundos.",
          "Los datos de contacto de cada página salen ofuscados, verificado sobre el build de producción.",
        ],
        meta: [
          { label: "Rol", value: "Único desarrollador" },
          { label: "Sitios", value: "10+" },
          { label: "Idiomas", value: "es · en · pt" },
        ],
        stack: stackCms,
      },
    ],
    openSourceTitle: "Open source",
    openSource: openSourceEs,
    earlierTitle: "Antes",
    earlier: [
      {
        name: "Barbershop",
        note: "E-commerce en equipo del bootcamp: turnos, carrito, pagos, panel de administración. React, Redux Toolkit, Express, MongoDB.",
        href: `${github}/barbershop-front`,
      },
      {
        name: "Elea Chat",
        note: "Primer trabajo freelance: el front de un producto de chat con IA para un estudio de diseño.",
        href: `${github}/elea`,
      },
      {
        name: "Expenses Tracker",
        note: "App full-stack individual con persistencia sin login. TypeScript, React, Material UI, Express.",
        href: `${github}/expences_tracker`,
      },
    ],
    servicesTitle: "Servicios",
    servicesIntro:
      "Trabajo freelance que tomo, para equipos de venta que ya operan sobre un CRM y quieren IA trabajando adentro.",
    services: [
      {
        title: "Agentes de IA en WhatsApp",
        body: "Agentes que califican, hacen seguimiento y agendan, conectados a Kommo, HubSpot o respond.io, con un pase prolijo a tu equipo.",
      },
      {
        title: "IA dentro de tu CRM",
        body: "Campos que se completan solos desde el chat, puntaje de leads y una revisión de cada conversación para que el supervisor deje de muestrear al azar.",
      },
      {
        title: "Integraciones de CRM",
        body: "Webhooks, sincronizaciones en dos sentidos, campos completados desde la conversación, API de Conversiones de Meta para que la pauta optimice sobre ventas cerradas.",
      },
      {
        title: "Landings que venden",
        body: "Páginas rápidas en Next.js o HTML cuyos formularios dejan un lead validado en tu CRM en segundos.",
      },

    ],
    stackTitle: "Con qué trabajo",
    stack: [
      { group: "IA", items: ["OpenAI", "Gemini", "Agentes con tools", "RAG", "Agentes de voz por SIP", "ElevenLabs"] },
      { group: "Front end", items: ["TypeScript", "React 19", "Next.js 16", "Mantine", "Tailwind"] },
      { group: "Back end", items: ["Node.js", "NestJS", "Express", "Prisma", "Mongoose", "BullMQ", "Socket.io"] },
      { group: "Datos", items: ["MongoDB", "PostgreSQL", "Redis", "Búsqueda vectorial"] },
      { group: "Plataformas", items: ["WhatsApp Cloud API", "Meta Graph API", "Kommo", "HubSpot", "respond.io"] },
      { group: "Ops", items: ["Railway", "Vercel", "Cloudflare", "Docker", "Linux"] },
    ],
    aboutTitle: "Sobre mí",
    about: [
      "Nací en Argentina y pasé casi toda mi infancia en Miami, así que trabajo en inglés y en español sin cambiar de marcha. Empecé a programar a los 16 modificando juegos que me gustaban.",
      "Hice dos años de ingeniería en software en la UBA y dos más en la UADE, y después el bootcamp full-stack de Henry. Desde entonces pasé de armar apps de práctica a operar sistemas en producción de los que dependen equipos de venta reales cada mañana.",
      "Trabajo mejor cuando un sistema es mío de punta a punta, desde el modelo de datos y el deploy hasta leer logs de producción cuando algo falla y hablar con el cliente sobre qué construir después.",
    ],
    contactTitle: "Hablemos",
    contactBody:
      "Contame qué estás construyendo o qué se rompió. Respondo en el día, en español o en inglés.",
    emailLabel: "Copiar email",
    copied: "Copiado",
    cv: "CV (PDF)",
    footer: "Hecho con Astro. Sin trackers ni cookies.",
  },
};
