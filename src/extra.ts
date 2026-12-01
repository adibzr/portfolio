import type { Lang } from "./content";

type Msg = { from: "lead" | "agent"; text: string };

export type Extra = {
  tagline: [string, string, string];
  demoLabel: string;
  demoNote: string;
  chatName: string;
  chatStatus: string;
  typing: string;
  chat: Msg[];
  columns: [string, string, string];
  cardName: string;
  cardFields: { label: string; value: string }[];
  conversion: string;
  conversionSub: string;
  marquee: string;
  scroll: string;
  badge: string;
  stackIntro: string;
  contactLoop: string;
  serviceIcons: string[];
  wa: { label: string; text: string };
  form: {
    title: string;
    name: string;
    email: string;
    company: string;
    optional: string;
    message: string;
    send: string;
    sending: string;
    ok: string;
    okTitle: string;
    again: string;
    fail: string;
    subject: string;
  };
  ai: { nav: string; title: string; intro: string; items: { icon: string; title: string; body: string }[] };
};

export const extra: Record<Lang, Extra> = {
  en: {
    tagline: ["I build AI agents", "that sell on WhatsApp,", "and the CRMs they report to."],
    demoLabel: "Replay",
    demoNote: "A typical lead going through the platform. Names and numbers invented.",
    chatName: "Laura M.",
    chatStatus: "online",
    typing: "AI agent is typing",
    chat: [
      { from: "lead", text: "Hi! Saw your ad. How much is the SUV with financing?" },
      { from: "agent", text: "Hi Laura! It starts at $28,900 with 60 monthly payments. Do you have a car to trade in?" },
      { from: "lead", text: "Yes, a 2019 hatchback" },
      { from: "agent", text: "Perfect. Martín can see you tomorrow at 10:00. Should I book it?" },
      { from: "lead", text: "Book it 👍" },
    ],
    columns: ["New", "Qualified", "Meeting"],
    cardName: "Laura M.",
    cardFields: [
      { label: "Interest", value: "SUV, financed" },
      { label: "Trade-in", value: "2019 hatchback" },
      { label: "Meeting", value: "Tue 10:00 · Martín" },
    ],
    conversion: "Conversion sent to Meta",
    conversionSub: "Schedule · server-side",
    marquee: "Plugged into",
    scroll: "Scroll",
    badge: "",
    stackIntro: "Every tool on this list has shipped something that paying customers use today.",
    contactLoop: "Let's talk",
    serviceIcons: ["Bot", "Sparkles", "Workflow", "Rocket"],
    wa: { label: "Chat on WhatsApp", text: "Hi Adib, I saw your portfolio and want to talk about a project." },
    form: {
      title: "Or send me the details",
      name: "Name",
      email: "Email",
      company: "Company",
      optional: "optional",
      message: "What do you need?",
      send: "Send message",
      sending: "Sending",
      ok: "I got it and I'll reply to your email within a day.",
      okTitle: "Message sent",
      again: "Send another",
      fail: "It didn't send. Try again or write to me on WhatsApp.",
      subject: "Portfolio contact",
    },
    ai: {
      nav: "AI",
      title: "AI inside the CRM",
      intro: "Six pieces I've built and run in production. Each one reads from and writes to the CRM the team already uses, so nobody has to open another tool.",
      items: [
        { icon: "MessagesSquare", title: "Conversational agents", body: "Answer on WhatsApp, Instagram and web chat in the company's tone, ask the qualifying questions, book the meeting and hand the chat to a person when the lead is ready to buy." },
        { icon: "TextCursorInput", title: "CRM autofill", body: "Reads each conversation and writes budget, product, city and next step into the lead's fields. Changes the client marks as sensitive wait in an approval queue." },
        { icon: "Gauge", title: "Scoring and conversation review", body: "Scores every lead from what was actually said, flags deals going cold and grades each human or bot conversation for temperature and quality." },
        { icon: "BookOpenText", title: "Knowledge base", body: "Each client's documents, prices and policies indexed for vector search, so answers come from their own material instead of the model's memory." },
        { icon: "PhoneCall", title: "Voice calls", body: "Inbound and outbound AI calls over SIP, using the same agent engine and the same CRM tools as chat. The call record lands on the lead." },
        { icon: "ShieldCheck", title: "Guardrails and cost", body: "Layered prompt-injection defense on every user message, per-client token budgets with alerts, and bring-your-own-key for clients who want their own OpenAI or Gemini account." },
      ],
    },
  },
  es: {
    tagline: ["Construyo agentes de IA", "que venden por WhatsApp,", "y los CRMs donde reportan."],
    demoLabel: "Repetición",
    demoNote: "Un lead típico pasando por la plataforma. Nombres y números inventados.",
    chatName: "Laura M.",
    chatStatus: "en línea",
    typing: "El agente está escribiendo",
    chat: [
      { from: "lead", text: "¡Hola! Vi el anuncio. ¿Cuánto sale la SUV financiada?" },
      { from: "agent", text: "¡Hola Laura! Arranca en $28.900 en 60 cuotas. ¿Tenés un auto para entregar?" },
      { from: "lead", text: "Sí, un hatchback 2019" },
      { from: "agent", text: "Perfecto. Martín te puede ver mañana a las 10:00. ¿Te lo agendo?" },
      { from: "lead", text: "Dale 👍" },
    ],
    columns: ["Nuevo", "Calificado", "Reunión"],
    cardName: "Laura M.",
    cardFields: [
      { label: "Interés", value: "SUV financiada" },
      { label: "Usado", value: "Hatchback 2019" },
      { label: "Reunión", value: "Mar 10:00 · Martín" },
    ],
    conversion: "Conversión enviada a Meta",
    conversionSub: "Schedule · server-side",
    marquee: "Conectado con",
    scroll: "Bajá",
    badge: "",
    stackIntro: "Cada herramienta de esta lista llevó a producción algo que hoy usan clientes que pagan.",
    contactLoop: "Hablemos",
    serviceIcons: ["Bot", "Sparkles", "Workflow", "Rocket"],
    wa: { label: "Escribime por WhatsApp", text: "Hola Adib, vi tu portfolio y quiero hablar de un proyecto." },
    form: {
      title: "O mandame los detalles",
      name: "Nombre",
      email: "Email",
      company: "Empresa",
      optional: "opcional",
      message: "¿Qué necesitás?",
      send: "Enviar mensaje",
      sending: "Enviando",
      ok: "Me llegó y te respondo a tu email en el día.",
      okTitle: "Mensaje enviado",
      again: "Enviar otro",
      fail: "No se envió. Probá de nuevo o escribime por WhatsApp.",
      subject: "Contacto desde el portfolio",
    },
    ai: {
      nav: "IA",
      title: "IA dentro del CRM",
      intro: "Seis piezas que construí y opero en producción. Cada una lee y escribe en el CRM que el equipo ya usa, así nadie tiene que abrir otra herramienta.",
      items: [
        { icon: "MessagesSquare", title: "Agentes conversacionales", body: "Atienden por WhatsApp, Instagram y chat web con el tono de la empresa, hacen las preguntas de calificación, agendan la reunión y pasan el chat a una persona cuando el lead está listo para comprar." },
        { icon: "TextCursorInput", title: "Autocompletado del CRM", body: "Lee cada conversación y carga presupuesto, producto, ciudad y próximo paso en los campos del lead. Los cambios que el cliente marca como sensibles esperan en una cola de aprobación." },
        { icon: "Gauge", title: "Puntaje y revisión de conversaciones", body: "Puntúa cada lead por lo que realmente se dijo, avisa cuando una oportunidad se enfría y califica cada conversación, humana o de bot, por temperatura y calidad." },
        { icon: "BookOpenText", title: "Base de conocimiento", body: "Documentos, precios y políticas de cada cliente indexados para búsqueda vectorial, así las respuestas salen de su propio material y no de la memoria del modelo." },
        { icon: "PhoneCall", title: "Llamadas de voz", body: "Llamadas entrantes y salientes con IA por SIP, con el mismo motor de agentes y las mismas herramientas de CRM que el chat. El registro de la llamada queda en el lead." },
        { icon: "ShieldCheck", title: "Resguardos y costo", body: "Defensa en capas contra inyección de prompts en cada mensaje, presupuesto de tokens por cliente con alertas y clave propia para quienes quieren su cuenta de OpenAI o Gemini." },
      ],
    },
  },
};

export const marqueeBrands = [
  "whatsapp",
  "meta",
  "instagram",
  "messenger",
  "hubspot",
  "shopify",
  "woocommerce",
  "mercadopago",
  "googleads",
  "googlegemini",
  "elevenlabs",
  "mongodb",
  "postgresql",
  "redis",
];

export const stackBrands: { group: string; slugs: string[] }[] = [
  { group: "ai", slugs: ["googlegemini", "elevenlabs"] },
  { group: "front", slugs: ["typescript", "react", "nextdotjs", "mantine", "tailwindcss"] },
  { group: "back", slugs: ["nodedotjs", "nestjs", "express", "prisma", "socketdotio", "payloadcms"] },
  { group: "data", slugs: ["mongodb", "postgresql", "redis"] },
  { group: "platforms", slugs: ["whatsapp", "meta", "instagram", "hubspot", "shopify"] },
  { group: "ops", slugs: ["railway", "vercel", "cloudflare", "docker", "linux"] },
];
