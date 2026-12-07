import type {
  BehindTheWorkItem,
  CapabilityTag,
  FaqItem,
  FounderMember,
  Lang,
  ManifestoPhrase,
  OfficePrinciple,
  SectorItem,
  ServicePillarItem,
  ShowcaseProject,
  TestimonialCardItem,
  WhatsAppContact,
  WorkDimension,
} from '../types/wittBrand';

const BASE = import.meta.env.BASE_URL;
export const wittAsset = (relativePath: string) =>
  `${BASE}${relativePath.replace(/^\/+/, '')}`;

const cleanOptionalUrl = (raw?: string): string | undefined => {
  const val = raw?.trim();
  return val && /^https:\/\//i.test(val) ? val : undefined;
};

export const WITT_WHATSAPP_CONTACTS: WhatsAppContact[] = [
  {
    id: 'majo',
    name: 'Majo Iriarte',
    roleShort: {
      es: 'Implementación y Soporte',
      en: 'Implementation & Support',
    },
    digits: '59176114288',
    display: '+591 76114288',
  },
  {
    id: 'ricardo',
    name: 'Ricardo Rivero',
    roleShort: {
      es: 'Desarrollo Web, SaaS y Automatización',
      en: 'Web, SaaS & Automation',
    },
    digits: '59177126257',
    display: '+591 77126257',
  },
  {
    id: 'laura',
    name: 'Laura Ledezma',
    roleShort: {
      es: 'Diseño, Marca y Campañas',
      en: 'Design, Brand & Campaigns',
    },
    digits: '59173422625',
    display: '+591 73422625',
  },
  {
    id: 'ivan',
    name: 'Ivan Mancilla',
    roleShort: {
      es: 'Indexación Google, Métricas y Educación',
      en: 'Google Indexing, Metrics & Training',
    },
    digits: '59172878330',
    display: '+591 72878330',
  },
];

export const WITT_BRAND_CONFIG = {
  brand: 'witt',
  expansion: 'Whatever It Takes',
  domain: 'wittdev.com',
  siteUrl: (import.meta.env.VITE_SITE_URL || 'https://wittdev.com').trim().replace(/\/+$/, ''),
  whatsappNumber: '59176114288',
  whatsappDisplay: '+591 76114288',
  email: 'info@wittdev.com',
  foundersEmail: 'fundadores@wittdev.com',
  contactEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || '',
  social: {
    instagram: cleanOptionalUrl(import.meta.env.VITE_INSTAGRAM_URL),
    linkedin: cleanOptionalUrl(import.meta.env.VITE_LINKEDIN_URL),
    facebook: cleanOptionalUrl(import.meta.env.VITE_FACEBOOK_URL),
  },
  location: {
    es: 'Latinoamérica · Atención digital global',
    en: 'Latin America · Global digital studio',
  },
  hours: {
    es: { label: 'Lunes a viernes', value: '09:00 – 18:00' },
    en: { label: 'Monday–Friday', value: '09:00 – 18:00' },
  },
};

export function buildWhatsAppUrl(
  message: string,
  phoneDigits: string = WITT_BRAND_CONFIG.whatsappNumber
): string {
  const sanitized = phoneDigits.replace(/\D/g, '') || WITT_BRAND_CONFIG.whatsappNumber;
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

export const FOUNDERS_BY_LANG: Record<Lang, FounderMember[]> = {
  es: [
    {
      id: 'laura',
      name: 'Laura Ledezma',
      fullName: 'Laura Ledezma',
      role: 'COFUNDADORA · DISEÑO, MARCA Y CAMPAÑAS',
      specialty: 'Identidad visual, rediseño web y adquisición pagada',
      bio: 'Traduce la personalidad de cada negocio en experiencias claras, interfaces confiables y campañas publicitarias enfocadas en resultados reales.',
      image: wittAsset('images/witt/team/laura-ledezma.webp?v=20261205'),
      pillars: ['Diseño y Marca', 'Catálogos y Web', 'Campañas Ads'],
      email: 'laura@wittdev.com',
      whatsappDigits: '59173422625',
      whatsappDisplay: '+591 73422625',
    },
    {
      id: 'majo',
      name: 'Majo Iriarte',
      fullName: 'Majo Iriarte',
      role: 'COFUNDADORA · IMPLEMENTACIÓN, CAPACITACIÓN Y SOPORTE',
      specialty: 'Acompañamiento, gestión web y transferencia de conocimiento',
      bio: 'Asegura que cada herramienta implementada funcione en la operación diaria y capacita al equipo cliente para usarla con total autonomía.',
      image: wittAsset('images/witt/team/majo-iriarte.webp'),
      pillars: ['Capacitación', 'Soporte Web', 'Operación Diaria'],
      email: 'majo@wittdev.com',
      whatsappDigits: '59176114288',
      whatsappDisplay: '+591 76114288',
    },
    {
      id: 'ricardo',
      name: 'Ricardo Rivero',
      fullName: 'Ricardo Rivero',
      role: 'COFUNDADOR · DESARROLLO WEB, SAAS Y AUTOMATIZACIÓN',
      specialty: 'Software modular, reservas, citas y flujos automatizados',
      bio: 'Construye sistemas web, herramientas de agendamiento, plataformas SaaS e integraciones que reducen tareas manuales y ordenan procesos.',
      image: wittAsset('images/witt/team/ricardo-rivero.webp'),
      pillars: ['Desarrollo Web', 'Reservas y SaaS', 'Automatización'],
      email: 'ricardo@wittdev.com',
      whatsappDigits: '59177126257',
      whatsappDisplay: '+591 77126257',
    },
    {
      id: 'ivan',
      name: 'Teacher Ivan',
      fullName: 'Ivan Mancilla',
      role: 'COFUNDADOR · INDEXACIÓN, MÉTRICAS Y EDUCACIÓN DIGITAL',
      specialty: 'SEO técnico en Google, analítica y guías de aprendizaje',
      bio: 'Conecta indexación en Google, medición limpia de métricas y formación práctica para que cada negocio entienda y aproveche su ecosistema digital.',
      image: wittAsset('images/witt/team/teacher-ivan.webp?v=20261205'),
      pillars: ['Indexación Google', 'Métricas', 'Guías y Enseñanza'],
      email: 'ivan@wittdev.com',
      whatsappDigits: '59172878330',
      whatsappDisplay: '+591 72878330',
    },
  ],
  en: [
    {
      id: 'laura',
      name: 'Laura Ledezma',
      fullName: 'Laura Ledezma',
      role: 'CO-FOUNDER · DESIGN, BRAND & CAMPAIGNS',
      specialty: 'Visual identity, brand redesign & paid acquisition',
      bio: 'Turns each business identity into clear interfaces, cohesive digital design systems, and accountable advertising campaigns.',
      image: wittAsset('images/witt/team/laura-ledezma.webp?v=20261205'),
      pillars: ['Brand Redesign', 'Web & Catalogs', 'Ad Campaigns'],
      email: 'laura@wittdev.com',
      whatsappDigits: '59173422625',
      whatsappDisplay: '+591 73422625',
    },
    {
      id: 'majo',
      name: 'Majo Iriarte',
      fullName: 'Majo Iriarte',
      role: 'CO-FOUNDER · IMPLEMENTATION, TRAINING & SUPPORT',
      specialty: 'Client onboarding, web service management & enablement',
      bio: 'Ensures every deployed tool fits daily operations smoothly and trains your team so they manage their digital stack with confidence.',
      image: wittAsset('images/witt/team/majo-iriarte.webp'),
      pillars: ['Team Training', 'Web Support', 'Daily Operations'],
      email: 'majo@wittdev.com',
      whatsappDigits: '59176114288',
      whatsappDisplay: '+591 76114288',
    },
    {
      id: 'ricardo',
      name: 'Ricardo Rivero',
      fullName: 'Ricardo Rivero',
      role: 'CO-FOUNDER · WEB ENGINEERING, SAAS & AUTOMATION',
      specialty: 'Custom web tools, booking engines & workflow automation',
      bio: 'Engineers web platforms, reservation and appointment systems, B2B SaaS products, and automations that cut repetitive manual work.',
      image: wittAsset('images/witt/team/ricardo-rivero.webp'),
      pillars: ['Web & SaaS', 'Booking Systems', 'Automation'],
      email: 'ricardo@wittdev.com',
      whatsappDigits: '59177126257',
      whatsappDisplay: '+591 77126257',
    },
    {
      id: 'ivan',
      name: 'Teacher Ivan',
      fullName: 'Ivan Mancilla',
      role: 'CO-FOUNDER · GOOGLE INDEXING, METRICS & ENABLEMENT',
      specialty: 'Technical SEO, telemetry dashboards & practical guides',
      bio: 'Connects Google indexing, reliable event metrics, and clear training materials so clients understand and grow their digital tools.',
      image: wittAsset('images/witt/team/teacher-ivan.webp?v=20261205'),
      pillars: ['Google Indexing', 'Metrics Tracking', 'Knowledge Transfer'],
      email: 'ivan@wittdev.com',
      whatsappDigits: '59172878330',
      whatsappDisplay: '+591 72878330',
    },
  ],
};

export const WORK_DIMENSIONS_BY_LANG: Record<Lang, WorkDimension[]> = {
  es: [
    {
      index: '01',
      title: 'Desarrollar',
      subtitle: 'Tecnología adaptada a la necesidad real',
      description:
        'Creamos sitios web, catálogos, menús digitales, sistemas de reservas, software SaaS y automatizaciones pensadas para el funcionamiento concreto de tu negocio.',
      highlights: ['Sitios web y catálogos', 'Reservas, citas y SaaS', 'Flujos automatizados'],
    },
    {
      index: '02',
      title: 'Implementar',
      subtitle: 'Integración ordenada en la operación diaria',
      description:
        'Dejamos cada herramienta conectada con WhatsApp, buscadores, métricas y canales comerciales sin interrumpir el ritmo de trabajo de tu equipo.',
      highlights: ['Conexión con WhatsApp', 'Indexación en Google', 'Medición y campañas'],
    },
    {
      index: '03',
      title: 'Capacitar y Soportar',
      subtitle: 'Autonomía real con acompañamiento continuo',
      description:
        'No entregamos una caja negra: enseñamos a tu equipo a gestionar contenidos y herramientas con guías prácticas, y respaldamos la operación con soporte y mantenimiento.',
      highlights: ['Capacitación práctica', 'Guías y tutoriales', 'Mantenimiento continuo'],
    },
  ],
  en: [
    {
      index: '01',
      title: 'Develop',
      subtitle: 'Technology tailored to real operations',
      description:
        'We build websites, digital catalogs, QR menus, booking and appointment tools, B2B SaaS products, and automations aligned to how your business actually works.',
      highlights: ['Websites & catalogs', 'Bookings, scheduling & SaaS', 'Workflow automation'],
    },
    {
      index: '02',
      title: 'Implement',
      subtitle: 'Seamless integration into daily workflows',
      description:
        'Every solution goes live connected to WhatsApp, Google indexing, event metrics, and customer touchpoints without disrupting your daily operations.',
      highlights: ['WhatsApp integration', 'Google indexing & SEO', 'Metrics & ad funnels'],
    },
    {
      index: '03',
      title: 'Train & Support',
      subtitle: 'Real autonomy backed by ongoing maintenance',
      description:
        'Your relationship with witt never stops at launch: we train your staff with clear guides so they stay autonomous, backed by proactive maintenance and technical support.',
      highlights: ['Hands-on training', 'Clear user guides', 'Ongoing web maintenance'],
    },
  ],
};

export const VALUES_BY_LANG: Record<Lang, string[]> = {
  es: [
    'Determinación',
    'Innovación aplicada',
    'Profesionalismo',
    'Cercanía',
    'Eficiencia',
    'Adaptabilidad',
    'Transferencia de conocimiento',
  ],
  en: [
    'Determination',
    'Applied Innovation',
    'Professionalism',
    'Approachability',
    'Efficiency',
    'Adaptability',
    'Knowledge Transfer',
  ],
};

export const SECTORS_BY_LANG: Record<Lang, SectorItem[]> = {
  es: [
    {
      id: 'gastronomia',
      name: 'Gastronomía',
      examples: 'Restaurantes, cafeterías y cocinas digitales',
      needsSolved:
        'Menús digitales actualizables al instante, pedidos directos por WhatsApp y visibilidad local en Google.',
      recommendedTools: ['Menú digital QR', 'Pedidos vía WhatsApp', 'Google Business & SEO'],
    },
    {
      id: 'hoteleria',
      name: 'Hotelería',
      examples: 'Hoteles, alojamientos y hospedajes boutique',
      needsSolved:
        'Presencia web sólida, motores de consulta o reservas directas y automatización de respuestas a huéspedes.',
      recommendedTools: ['Web de reservas', 'Catálogo de habitaciones', 'Mensajería automatizada'],
    },
    {
      id: 'salud',
      name: 'Clínicas y Salud',
      examples: 'Clínicas, centros médicos y consultorios profesionales',
      needsSolved:
        'Agendamiento ordenado de citas, recordatorios automáticos y directorio claro de especialidades y médicos.',
      recommendedTools: ['Sistema de citas', 'Recordatorios automáticos', 'Web informativa'],
    },
    {
      id: 'educacion',
      name: 'Educación',
      examples: 'Colegios, universidades e instituciones educativas',
      needsSolved:
        'Portales claros de admisiones, automatización de solicitudes de información y capacitación a personal administrativo.',
      recommendedTools: ['Portal institucional', 'Formularios automatizados', 'Capacitación interna'],
    },
    {
      id: 'turismo',
      name: 'Turismo',
      examples: 'Agencias de viaje y operadores turísticos',
      needsSolved:
        'Catálogos visuales de paquetes y rutas, solicitudes rápidas por WhatsApp y campañas estacionales medibles.',
      recommendedTools: ['Catálogo de experiencias', 'Reservas directas', 'Campañas Ads + Métricas'],
    },
    {
      id: 'comercio',
      name: 'Comercio y PyMEs',
      examples: 'Tiendas, emprendedores y negocios locales',
      needsSolved:
        'Profesionalizar la presencia digital, mostrar productos sin fricción y centralizar consultas en un solo flujo.',
      recommendedTools: ['Catálogo interactivo', 'Rediseño de marca', 'Automatización de ventas'],
    },
    {
      id: 'deportes',
      name: 'Centros Deportivos',
      examples: 'Gimnasios, centros de entrenamiento y clubes',
      needsSolved:
        'Reserva de clases o canchas, gestión digital de planes y seguimiento claro de nuevos inscritos.',
      recommendedTools: ['Agenda de clases', 'Catálogo de membresías', 'Métricas de conversión'],
    },
    {
      id: 'b2b-saas',
      name: 'B2B y SaaS',
      examples: 'Empresas de servicios, software y startups',
      needsSolved:
        'Plataformas SaaS a medida, gestión de servicios web, indexación técnica, medición de eventos y campañas escalables.',
      recommendedTools: ['Producto SaaS B2B', 'Gestión web + SLA', 'SEO, Métricas y Ads'],
    },
  ],
  en: [
    {
      id: 'gastronomia',
      name: 'Gastronomy',
      examples: 'Restaurants, coffee shops & food brands',
      needsSolved:
        'Instantly editable QR digital menus, streamlined WhatsApp ordering, and crisp local search visibility.',
      recommendedTools: ['QR Digital Menu', 'WhatsApp Ordering', 'Local Google Indexing'],
    },
    {
      id: 'hoteleria',
      name: 'Hospitality',
      examples: 'Hotels, lodges & boutique stays',
      needsSolved:
        'Trust-building web presence, direct booking inquiry flows, and automated guest follow-up.',
      recommendedTools: ['Direct Booking Web', 'Room Catalog', 'Automated Inquiries'],
    },
    {
      id: 'salud',
      name: 'Clinics & Healthcare',
      examples: 'Clinics, care centers & private practices',
      needsSolved:
        'Frictionless appointment scheduling, automated patient reminders, and clear specialist directories.',
      recommendedTools: ['Appointment System', 'Automated Reminders', 'Accessible Clinic Site'],
    },
    {
      id: 'educacion',
      name: 'Education',
      examples: 'Schools, universities & training institutes',
      needsSolved:
        'Structured admissions portals, automated inquiry routing, and staff training for autonomous updates.',
      recommendedTools: ['Institutional Portal', 'Automated Admissions', 'Staff Enablement'],
    },
    {
      id: 'turismo',
      name: 'Tourism',
      examples: 'Travel agencies & tour operators',
      needsSolved:
        'Visual itinerary catalogs, instant WhatsApp quote requests, and measurable seasonal campaigns.',
      recommendedTools: ['Tour Catalog', 'Booking Requests', 'Ads & Tracking'],
    },
    {
      id: 'comercio',
      name: 'Retail & Small Business',
      examples: 'Shops, entrepreneurs & growing local brands',
      needsSolved:
        'Professional digital presence, mobile product catalogs, and simplified order capture.',
      recommendedTools: ['Digital Catalog', 'Brand Redesign', 'Sales Automation'],
    },
    {
      id: 'deportes',
      name: 'Sports Centers',
      examples: 'Gyms, training facilities & sports clubs',
      needsSolved:
        'Class and court booking flows, clear membership showcases, and measurable lead acquisition.',
      recommendedTools: ['Class Scheduling', 'Membership Portal', 'Conversion Tracking'],
    },
    {
      id: 'b2b-saas',
      name: 'B2B & SaaS',
      examples: 'Software startups & B2B service teams',
      needsSolved:
        'Modular SaaS applications, managed web operations, technical Google indexing, server-side metrics, and ad campaigns.',
      recommendedTools: ['B2B SaaS Core', 'Managed Web Ops', 'SEO, Metrics & Ads'],
    },
  ],
};

export const PRINCIPLES_BY_LANG: Record<Lang, OfficePrinciple[]> = {
  es: [
    {
      number: '01',
      title: 'LA TECNOLOGÍA DEBE RESOLVER, NO COMPLICAR',
      description:
        'No creemos en sumar complejidad técnica solo para sonar sofisticados. Cuestionamos el brief desde el inicio para diseñar la herramienta exacta que tu equipo sí va a usar todos los días.',
      tag: 'Soluciones prácticas',
    },
    {
      number: '02',
      title: 'DESARROLLAMOS Y ENSEÑAMOS A USARLO',
      description:
        'Un proyecto de witt no termina el día que se publica la web o la automatización. Capacitamos a tu personal con guías comprensibles para que tengan autonomía real sin depender de terceros para cada cambio.',
      tag: 'Autonomía del cliente',
    },
    {
      number: '03',
      title: 'DISEÑO SIN ESTRATEGIA ES SOLO DECORACIÓN',
      description:
        'Cuidamos cada detalle visual bajo nuestro sistema Dynamic Digital, pero siempre conectado a objetivos concretos: carga rápida, indexación en Google, medición confiable de métricas y conversión directa.',
      tag: 'Impacto medible',
    },
    {
      number: '04',
      title: 'CERO PROMESAS VACÍAS, MÁXIMA EJECUCIÓN',
      description:
        'Whatever It Takes significa compromiso real y comunicación honesta sin rodeos. Mostramos demostraciones reales, explicamos cada paso en lenguaje cotidiano y respaldamos lo implementado con soporte continuo.',
      tag: 'Compromiso Whatever It Takes',
    },
  ],
  en: [
    {
      number: '01',
      title: 'TECHNOLOGY SHOULD SOLVE, NOT COMPLICATE',
      description:
        'We never add technical complexity just to sound impressive. We review your operational reality first so every website, booking flow, or SaaS tool gets used comfortably every day.',
      tag: 'Practical engineering',
    },
    {
      number: '02',
      title: 'WE BUILD IT AND TRAIN YOUR TEAM',
      description:
        'Launch day is not the finish line. We provide hands-on training and clear documentation so your staff understands and operates your new digital tools with real independence.',
      tag: 'Client autonomy',
    },
    {
      number: '03',
      title: 'DESIGN WITHOUT STRATEGY IS JUST DECOR',
      description:
        'We care deeply about bold, clean design—paired directly with fast loading speeds, Google indexing, clean event telemetry, and frictionless WhatsApp conversion.',
      tag: 'Wired to outcomes',
    },
    {
      number: '04',
      title: 'ZERO HYPE, RELENTLESS EXECUTION',
      description:
        'Whatever It Takes means honest communication, realistic timelines, and four senior founders staying accountable through development, training, and ongoing maintenance.',
      tag: 'Whatever It Takes',
    },
  ],
};

export const CAPABILITIES_BY_LANG: Record<Lang, CapabilityTag[]> = {
  es: [
    {
      id: 'cap-web',
      label: 'Desarrollo Web Corporativo',
      serviceId: 'web-dev',
      category: 'Presencia Digital',
      detail: 'Sitios web claros, rápidos y adaptados a móvil para presentar tu negocio con profesionalismo.',
      deliverable: 'Arquitectura web + diseño responsive + conexión directa a WhatsApp',
    },
    {
      id: 'cap-menus',
      label: 'Catálogos y Menús Digitales',
      serviceId: 'catalogs-menus',
      category: 'Gastronomía y Comercio',
      detail: 'Cartas QR y catálogos de productos fáciles de actualizar para restaurantes, tiendas y servicios.',
      deliverable: 'Catálogo interactivo administrable con envío de pedidos por WhatsApp',
    },
    {
      id: 'cap-booking',
      label: 'Reservas y Agendamiento',
      serviceId: 'booking-scheduling',
      category: 'Operación de Clientes',
      detail: 'Sistemas de citas y reservas en línea pensados para clínicas, hoteles, turismo y centros deportivos.',
      deliverable: 'Calendario en línea + confirmaciones automáticas + control de cupos',
    },
    {
      id: 'cap-auto',
      label: 'Automatización de Procesos',
      serviceId: 'automation',
      category: 'Eficiencia Operativa',
      detail: 'Conectamos formularios, WhatsApp, CRM y hojas internas para eliminar tareas manuales repetitivas.',
      deliverable: 'Flujos integrados entre herramientas + alertas automáticas',
    },
    {
      id: 'cap-saas',
      label: 'Productos SaaS B2B',
      serviceId: 'saas',
      category: 'Software Escalable',
      detail: 'Desarrollo de herramientas web modulares y portales de clientes listos para operar por suscripción.',
      deliverable: 'Plataforma web multiusuario + paneles de administración y control',
    },
    {
      id: 'cap-training',
      label: 'Capacitación y Guías',
      serviceId: 'training',
      category: 'Transferencia de Conocimiento',
      detail: 'Enseñamos a tu equipo a usar, editar y aprovechar cada herramienta digital implementada.',
      deliverable: 'Sesiones prácticas en vivo + manuales breves y material de apoyo',
    },
    {
      id: 'cap-support',
      label: 'Soporte y Mantenimiento Web',
      serviceId: 'support',
      category: 'Continuidad Técnica',
      detail: 'Gestión de servicios web, actualizaciones, monitoreo de disponibilidad y asistencia técnica oportuna.',
      deliverable: 'Mantenimiento preventivo + respaldo + gestión de hosting y rendimiento',
    },
    {
      id: 'cap-brand',
      label: 'Rediseño de Marca',
      serviceId: 'brand-growth',
      category: 'Identidad Visual',
      detail: 'Actualización de imagen, sistemas visuales, tipografía y piezas comerciales listas para vender.',
      deliverable: 'Sistema visual adaptable + componentes de marca y UI',
    },
    {
      id: 'cap-google',
      label: 'Indexación en Google y SEO',
      serviceId: 'brand-growth',
      category: 'Visibilidad Orgánica',
      detail: 'Rastreo técnico, sitemaps, datos estructurados y optimización para que tu negocio aparezca en Google.',
      deliverable: 'Auditoría Search Console + Schema JSON-LD + velocidad optimizada',
    },
    {
      id: 'cap-metrics',
      label: 'Medición de Métricas',
      serviceId: 'brand-growth',
      category: 'Datos y Claridad',
      detail: 'Configuración limpia de eventos de conversión y tableros para saber exactamente qué funciona.',
      deliverable: 'Instrumentación de eventos + tablero de indicadores clave',
    },
    {
      id: 'cap-ads',
      label: 'Campañas Publicitarias',
      serviceId: 'brand-growth',
      category: 'Adquisición Pagada',
      detail: 'Gestión de anuncios en Google y Meta enfocada en consultas reales y retorno transparente.',
      deliverable: 'Estructura de campañas + creatividades + optimización semanal',
    },
    {
      id: 'cap-wa',
      label: 'Embudos con WhatsApp',
      serviceId: 'automation',
      category: 'Conversión Directa',
      detail: 'Mensajes prellenados por servicio, respuestas rápidas y ordenamiento de solicitudes entrantes.',
      deliverable: 'Enlace inteligente por servicio + flujo de atención inicial',
    },
  ],
  en: [
    {
      id: 'cap-web',
      label: 'Business Web Development',
      serviceId: 'web-dev',
      category: 'Digital Presence',
      detail: 'Fast, mobile-first websites engineered to present your business clearly and convert visitors.',
      deliverable: 'Custom web architecture + responsive UI + direct WhatsApp hooks',
    },
    {
      id: 'cap-menus',
      label: 'Digital Catalogs & QR Menus',
      serviceId: 'catalogs-menus',
      category: 'Hospitality & Retail',
      detail: 'Self-editable product catalogs and restaurant menus ready for instant mobile browsing.',
      deliverable: 'Interactive catalog + WhatsApp order routing',
    },
    {
      id: 'cap-booking',
      label: 'Booking & Scheduling Systems',
      serviceId: 'booking-scheduling',
      category: 'Client Operations',
      detail: 'Online appointment and reservation workflows tailored to clinics, hotels, tours, and gyms.',
      deliverable: 'Online calendar + automated confirmations + slot management',
    },
    {
      id: 'cap-auto',
      label: 'Workflow Automation',
      serviceId: 'automation',
      category: 'Operational Efficiency',
      detail: 'Connect forms, WhatsApp, CRMs, and internal spreadsheets to eliminate repetitive manual entry.',
      deliverable: 'API & webhook integrations + automated team notifications',
    },
    {
      id: 'cap-saas',
      label: 'B2B SaaS Software',
      serviceId: 'saas',
      category: 'Modular Software',
      detail: 'Multi-tenant web tools and customer portals built for reliability and recurring usage.',
      deliverable: 'Custom web application + admin & client dashboards',
    },
    {
      id: 'cap-training',
      label: 'Team Training & Guides',
      serviceId: 'training',
      category: 'Knowledge Transfer',
      detail: 'We teach your team how to manage, update, and get real daily value from every tool shipped.',
      deliverable: 'Live walkthrough sessions + concise playbooks',
    },
    {
      id: 'cap-support',
      label: 'Web Management & Support',
      serviceId: 'support',
      category: 'Technical Continuity',
      detail: 'Managed hosting, updates, uptime checks, speed optimization, and responsive technical support.',
      deliverable: 'Preventive maintenance + backups + managed deployments',
    },
    {
      id: 'cap-brand',
      label: 'Brand Redesign',
      serviceId: 'brand-growth',
      category: 'Visual Identity',
      detail: 'Modern identity overhauls, component libraries, and commercial collateral built for clarity.',
      deliverable: 'Visual identity system + reusable UI & deck assets',
    },
    {
      id: 'cap-google',
      label: 'Google Indexing & Technical SEO',
      serviceId: 'brand-growth',
      category: 'Organic Visibility',
      detail: 'Crawlability, XML sitemaps, structured schema, and Core Web Vitals optimization.',
      deliverable: 'Search Console setup + JSON-LD schema + performance pass',
    },
    {
      id: 'cap-metrics',
      label: 'Metrics & Event Tracking',
      serviceId: 'brand-growth',
      category: 'Data Clarity',
      detail: 'Clean conversion instrumentation and KPI dashboards your whole team can understand.',
      deliverable: 'Conversion tracking + executive KPI view',
    },
    {
      id: 'cap-ads',
      label: 'Advertising Campaigns',
      serviceId: 'brand-growth',
      category: 'Paid Acquisition',
      detail: 'Focused Google and Meta ad campaigns aligned with landing pages and measurable leads.',
      deliverable: 'Campaign setup + creative variants + weekly optimization',
    },
    {
      id: 'cap-wa',
      label: 'WhatsApp Conversion Flows',
      serviceId: 'automation',
      category: 'Direct Conversion',
      detail: 'Pre-filled service intents and clean inquiry routing straight into your sales channel.',
      deliverable: 'Service-specific WhatsApp triggers + structured intake',
    },
  ],
};

export const BEHIND_THE_WORK_BY_LANG: Record<Lang, BehindTheWorkItem[]> = {
  es: [
    {
      id: 'btw-1',
      title: 'Sitios web, catálogos y menús QR',
      category: 'SOLUCIONES WEB',
      caption: 'Experiencias rápidas para gastronomía, hotelería y comercios conectadas a WhatsApp.',
      image: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
    },
    {
      id: 'btw-2',
      title: 'Carpeta corporativa Dynamic Digital',
      category: 'SISTEMA DE MARCA',
      caption: 'Identidad oficial en Graphite, Off White y cortes diagonales Acid Green.',
      image: wittAsset('images/witt/editorial/brand-folder.webp'),
    },
    {
      id: 'btw-3',
      title: 'Reservas, citas y automatización',
      category: 'PROCESOS DIGITALES',
      caption: 'Menos tareas repetitivas mediante agendas en línea y flujos conectados.',
      image: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
    },
    {
      id: 'btw-4',
      title: 'Desarrollar · Implementar · Capacitar',
      category: 'METODOLOGÍA WITT',
      caption: 'Acompañamos a tu equipo con guías prácticas para que domine sus herramientas.',
      image: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
    },
    {
      id: 'btw-5',
      title: 'Diagnóstico y propuesta comercial',
      category: 'ESTRATEGIA CLARA',
      caption: 'Alcance concreto, diagnóstico honesto y próximos pasos definidos desde el día uno.',
      image: wittAsset('images/witt/editorial/brand-proposal.webp'),
    },
    {
      id: 'btw-6',
      title: 'SaaS, indexación Google y campañas',
      category: 'TECNOLOGÍA Y DATOS',
      caption: 'Software modular, posicionamiento técnico, métricas confiables y pauta digital.',
      image: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
    },
  ],
  en: [
    {
      id: 'btw-1',
      title: 'Websites, Catalogs & QR Menus',
      category: 'WEB SOLUTIONS',
      caption: 'Fast mobile experiences for hospitality, food, and retail wired straight to WhatsApp.',
      image: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
    },
    {
      id: 'btw-2',
      title: 'Dynamic Digital Brand Folder',
      category: 'BRAND SYSTEM',
      caption: 'Official Graphite, Off White, and Acid Green diagonal brand system.',
      image: wittAsset('images/witt/editorial/brand-folder.webp'),
    },
    {
      id: 'btw-3',
      title: 'Bookings & Workflow Automation',
      category: 'DIGITAL OPERATIONS',
      caption: 'Fewer repetitive tasks through connected calendars and automated confirmations.',
      image: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
    },
    {
      id: 'btw-4',
      title: 'Develop · Implement · Train',
      category: 'WITT METHODOLOGY',
      caption: 'We train your team with practical guides so they run their tools independently.',
      image: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
    },
    {
      id: 'btw-5',
      title: 'Clear Diagnostic & Proposal',
      category: 'STRUCTURED SCOPE',
      caption: 'Transparent scope, practical diagnostics, and defined next steps from day one.',
      image: wittAsset('images/witt/editorial/brand-proposal.webp'),
    },
    {
      id: 'btw-6',
      title: 'SaaS, Google Indexing & Campaigns',
      category: 'TECH & DATA',
      caption: 'Modular software, technical SEO, reliable metrics, and paid campaign management.',
      image: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
    },
  ],
};

export const FAQS_BY_LANG: Record<Lang, FaqItem[]> = {
  es: [
    {
      id: 'faq-1',
      question: '¿Qué incluye exactamente la capacitación cuando terminan un proyecto?',
      answer:
        'Cada entrega incluye sesiones prácticas con tu equipo y guías paso a paso adaptadas a tu operación. El objetivo es que sepan actualizar contenidos, gestionar reservas o catálogos y leer sus métricas sin depender de soporte externo para tareas cotidianas.',
    },
    {
      id: 'faq-2',
      question: '¿Cuál es la diferencia entre capacitación y soporte y mantenimiento?',
      answer:
        'La capacitación desarrolla el conocimiento y la autonomía de tu equipo para usar las herramientas todos los días. El soporte y mantenimiento cubre actualizaciones técnicas, monitoreo, copias de seguridad y resolución rápida ante cualquier incidencia.',
    },
    {
      id: 'faq-3',
      question: '¿Trabajan solo con los siete sectores listados o también con empresas B2B y SaaS?',
      answer:
        'Tenemos experiencia directa en gastronomía, hotelería, clínicas y salud, educación, turismo, comercio minorista y centros deportivos, y aplicamos la misma metodología práctica para empresas B2B, startups SaaS y equipos que necesitan automatización, SEO y campañas.',
    },
    {
      id: 'faq-4',
      question: '¿Cómo iniciamos un proyecto con witt?',
      answer:
        'El primer paso es una conversación breve por WhatsApp o formulario. Escuchamos cómo opera hoy tu negocio, identificamos qué herramienta genera mayor impacto primero y te enviamos una propuesta clara de alcance, tiempos y capacitación.',
    },
    {
      id: 'faq-5',
      question: '¿Pueden rediseñar nuestra marca o sitio actual sin perder posicionamiento en Google?',
      answer:
        'Sí. Al ejecutar un rediseño cuidamos redirecciones, estructura de URLs, marcado Schema JSON-LD, velocidad de carga e indexación en Google Search Console para proteger y fortalecer tu visibilidad orgánica.',
    },
    {
      id: 'faq-6',
      question: '¿Cómo funciona la medición de métricas y campañas publicitarias?',
      answer:
        'Configuramos primero una medición confiable de eventos clave (formularios, clics a WhatsApp, reservas o registros SaaS) y sobre esa base gestionamos campañas en Google y Meta Ads con reportes claros y comprensibles.',
    },
  ],
  en: [
    {
      id: 'faq-1',
      question: 'What is included in your training and knowledge transfer?',
      answer:
        'Every project includes live hands-on walkthroughs with your staff plus concise guides tailored to your daily tools—so your team can update catalogs, manage bookings, and read metrics independently.',
    },
    {
      id: 'faq-2',
      question: 'How does training differ from support and maintenance?',
      answer:
        'Training empowers your team with everyday autonomy. Support and maintenance handles ongoing technical updates, hosting stewardship, backups, and fast troubleshooting whenever needed.',
    },
    {
      id: 'faq-3',
      question: 'Do you only serve the seven listed sectors or B2B/SaaS companies as well?',
      answer:
        'We actively serve gastronomy, hospitality, healthcare clinics, education, tourism, retail/small businesses, and sports centers, while also building B2B SaaS platforms, workflow automations, and growth engines for tech-forward teams.',
    },
    {
      id: 'faq-4',
      question: 'How do we kick off a project with witt?',
      answer:
        'Start directly via WhatsApp or our quick inquiry modal. We review your current process, pinpoint what brings immediate operational clarity, and share a concrete scope covering build, implementation, and training.',
    },
    {
      id: 'faq-5',
      question: 'Can you redesign our brand or website without hurting Google indexing?',
      answer:
        'Yes. Every redesign includes URL mapping, clean redirects, JSON-LD structured data, fast Core Web Vitals, and Google Search Console checks so organic visibility is protected and strengthened.',
    },
    {
      id: 'faq-6',
      question: 'How do you handle metrics tracking and advertising campaigns?',
      answer:
        'We instrument reliable conversion events first (WhatsApp clicks, bookings, lead forms, or SaaS signups) and then manage Google and Meta campaigns using transparent KPIs you can verify anytime.',
    },
  ],
};

export const MANIFESTO_TOKENS_BY_LANG: Record<Lang, ManifestoPhrase[]> = {
  es: [
    { text: 'En witt hacemos lo que haga falta para que la tecnología trabaje a favor de tu operación diaria:' },
    {
      text: 'creamos software SaaS a medida,',
      badgeAfter: { label: 'Whatever It Takes', tone: 'acid', rotate: -4 },
    },
    { text: 'plataformas web rápidas, reservas y flujos automatizados que eliminan fricción manual,' },
    {
      text: 'posicionamos tu marca en Google con métricas claras y campañas rentables,',
      badgeAfter: { label: 'SaaS & Growth', tone: 'graphite', rotate: 3.5 },
    },
    {
      text: 'y capacitamos a tu equipo desde el día uno para que opere con autonomía real y soporte continuo.',
      badgeAfter: { label: 'Autonomía Real', tone: 'white', rotate: -3 },
    },
  ],
  en: [
    { text: 'At witt, Whatever It Takes means turning technology into dependable daily execution:' },
    {
      text: 'we build modular B2B SaaS products,',
      badgeAfter: { label: 'Whatever It Takes', tone: 'acid', rotate: -4 },
    },
    { text: 'high-speed web systems, booking flows, and automations that cut manual busywork,' },
    {
      text: 'pair brand redesign with clean Google indexing, event metrics, and ROI-tracked ads,',
      badgeAfter: { label: 'SaaS & Growth', tone: 'graphite', rotate: 3.5 },
    },
    {
      text: 'and train your team hands-on so every deployed tool keeps performing with ongoing support.',
      badgeAfter: { label: 'Full Autonomy', tone: 'white', rotate: -3 },
    },
  ],
};

// Archived showcase catalog structure — kept modular and ready for verified real client case studies.
export const SHOWCASE_PROJECTS_BY_LANG: Record<Lang, ShowcaseProject[]> = {
  es: [
    {
      id: 'proj-saas',
      title: 'WItt Core SaaS',
      category: 'Software SaaS B2B',
      categoryId: 'saas',
      tagline: 'Panel multiusuario, suscripciones y métricas en tiempo real.',
      summary:
        'Arquitectura SaaS modular para empresas de servicios y operaciones internas con control de roles, reportes claros e integraciones API.',
      primaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryTitle: 'Módulo Operativo + Telemetría',
      secondaryMetrics: ['React + TypeScript', 'KPIs en tiempo real', 'API & Webhooks'],
      serviceId: 'saas',
      monogram: 'S1',
      accentStyle: 'acid',
    },
    {
      id: 'proj-web-catalog',
      title: 'Carta QR & Catálogo Vivo',
      category: 'Web & Catálogos Digitales',
      categoryId: 'web',
      tagline: 'Menús actualizables en segundos conectados directo a WhatsApp.',
      summary:
        'Diseñado para gastronomía y comercios minoristas: carga instantánea móvil, categorías filtrables y pedido prellenado por WhatsApp.',
      primaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryTitle: 'Conversión Directa sin Comisiones',
      secondaryMetrics: ['Catálogo QR móvil', 'Pedido a WhatsApp', 'Autoedición simple'],
      serviceId: 'catalogs-menus',
      monogram: 'W2',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-automation',
      title: 'Agenda & Flujo Cero Fricción',
      category: 'Automatización & Reservas',
      categoryId: 'automation',
      tagline: 'Citas ordenadas, confirmaciones automáticas y alertas al equipo.',
      summary:
        'Sistema pensado para clínicas, hotelería, turismo y centros deportivos que reemplaza agendas manuales por disponibilidad en vivo.',
      primaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryTitle: 'Orquestación Calendar + CRM',
      secondaryMetrics: ['Cupos en línea', 'Recordatorios auto', 'Sincronización CRM'],
      serviceId: 'booking-scheduling',
      monogram: 'A3',
      accentStyle: 'acid',
    },
    {
      id: 'proj-brand',
      title: 'Identidad Dynamic Digital',
      category: 'Rediseño de Marca',
      categoryId: 'brand-growth',
      tagline: 'Sistemas visuales ágiles, memorables y listos para interfaz web.',
      summary:
        'Transformamos marcas estáticas en sistemas visuales coherentes: carpeta comercial, piezas UI, tipografía de alto contraste y guías de uso.',
      primaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryImage: wittAsset('images/witt/editorial/brand-tote.webp'),
      secondaryTitle: 'Sistema Gráfico Aplicado',
      secondaryMetrics: ['Manual & Tokens', 'Componentes UI', 'Material Comercial'],
      serviceId: 'brand-growth',
      monogram: 'M4',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-seo-metrics',
      title: 'Visibilidad Google & Métricas',
      category: 'Indexación & Analítica',
      categoryId: 'brand-growth',
      tagline: 'SEO técnico verificable e instrumentación limpia de conversiones.',
      summary:
        'Estructuramos datos JSON-LD, sitemaps, Core Web Vitals y eventos de WhatsApp o formulario para medir retorno con exactitud.',
      primaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryTitle: 'Search Console + Embudos Ads',
      secondaryMetrics: ['Schema JSON-LD', 'Eventos reales', 'Pauta optimizada'],
      serviceId: 'brand-growth',
      monogram: 'G5',
      accentStyle: 'acid',
    },
    {
      id: 'proj-training',
      title: 'Academia Interna & Soporte',
      category: 'Capacitación & Mantenimiento',
      categoryId: 'web',
      tagline: 'Tu equipo capacitado desde el lanzamiento + gestión web continua.',
      summary:
        'Transferencia de conocimiento práctica con guías paso a paso y respaldo técnico permanente para hosting, actualizaciones y uptime.',
      primaryImage: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryTitle: 'Autonomía + Continuidad SLA',
      secondaryMetrics: ['Sesiones en vivo', 'Guías prácticas', 'Soporte Web 24/7'],
      serviceId: 'training',
      monogram: 'C6',
      accentStyle: 'graphite',
    },
  ],
  en: [
    {
      id: 'proj-saas',
      title: 'WItt Core SaaS',
      category: 'B2B SaaS Software',
      categoryId: 'saas',
      tagline: 'Multi-tenant dashboards, recurring subscriptions & real-time telemetry.',
      summary:
        'Modular SaaS architecture built for service operators and growing teams with clean role permissions, KPI views, and API integrations.',
      primaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryTitle: 'Operations Core + Telemetry',
      secondaryMetrics: ['React + TypeScript', 'Live KPI Boards', 'API & Webhooks'],
      serviceId: 'saas',
      monogram: 'S1',
      accentStyle: 'acid',
    },
    {
      id: 'proj-web-catalog',
      title: 'QR Menu & Live Catalog',
      category: 'Web & Digital Catalogs',
      categoryId: 'web',
      tagline: 'Instantly updated catalogs wired straight into WhatsApp ordering.',
      summary:
        'Engineered for restaurants and retail businesses: instant mobile load, category filtering, and pre-filled WhatsApp checkout messages.',
      primaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryTitle: 'Direct Commission-Free Orders',
      secondaryMetrics: ['Mobile QR Catalog', 'WhatsApp Routing', 'Simple Editing'],
      serviceId: 'catalogs-menus',
      monogram: 'W2',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-automation',
      title: 'Zero-Friction Booking Flow',
      category: 'Automation & Scheduling',
      categoryId: 'automation',
      tagline: 'Structured appointments, auto-confirmations, and instant alerts.',
      summary:
        'Built for clinics, boutique hotels, tour operators, and sports clubs replacing spreadsheet scheduling with live slot availability.',
      primaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryTitle: 'Calendar + CRM Orchestration',
      secondaryMetrics: ['Live Slots', 'Auto Reminders', 'CRM Sync'],
      serviceId: 'booking-scheduling',
      monogram: 'A3',
      accentStyle: 'acid',
    },
    {
      id: 'proj-brand',
      title: 'Dynamic Digital Identity',
      category: 'Brand Redesign',
      categoryId: 'brand-growth',
      tagline: 'Sharp, cohesive visual systems built specifically for digital products.',
      summary:
        'We evolve outdated visuals into sharp brand systems: sales decks, web components, accessible contrast palettes, and usage standards.',
      primaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryImage: wittAsset('images/witt/editorial/brand-tote.webp'),
      secondaryTitle: 'Applied Brand Architecture',
      secondaryMetrics: ['Tokens & Guidelines', 'UI System', 'Sales Collateral'],
      serviceId: 'brand-growth',
      monogram: 'M4',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-seo-metrics',
      title: 'Google Indexing & Metrics',
      category: 'Technical SEO & Analytics',
      categoryId: 'brand-growth',
      tagline: 'Verifiable technical indexing paired with clean event measurement.',
      summary:
        'Structured JSON-LD schema, XML sitemaps, Core Web Vitals speed passes, and accurate conversion tracking across WhatsApp and forms.',
      primaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryTitle: 'Search Console + Paid ROI',
      secondaryMetrics: ['JSON-LD Schema', 'Event Telemetry', 'ROI Ad Campaigns'],
      serviceId: 'brand-growth',
      monogram: 'G5',
      accentStyle: 'acid',
    },
    {
      id: 'proj-training',
      title: 'Team Playbooks & Web Care',
      category: 'Training & Support',
      categoryId: 'web',
      tagline: 'Hands-on client enablement paired with proactive web stewardship.',
      summary:
        'Practical walkthroughs and clear internal documentation backed by ongoing hosting management, security updates, and technical support.',
      primaryImage: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryTitle: 'Autonomy + Managed Uptime',
      secondaryMetrics: ['Live Onboarding', 'Team Playbooks', 'Managed Support'],
      serviceId: 'training',
      monogram: 'C6',
      accentStyle: 'graphite',
    },
  ],
};

export const SERVICE_JOURNEY_BY_LANG: Record<Lang, ServicePillarItem[]> = {
  es: [
    {
      id: 'srv-saas',
      index: '01',
      title: 'Software SaaS',
      subtitle: 'Productos digitales modulares',
      description:
        'Diseñamos y construimos plataformas SaaS B2B a medida con paneles multiusuario, suscripciones y lógica adaptada a tu negocio.',
      deliverable: 'Arquitectura web escalable + panel admin',
      serviceId: 'saas',
      iconName: 'saas',
    },
    {
      id: 'srv-web',
      index: '02',
      title: 'Desarrollo & Gestión Web',
      subtitle: 'Presencia sólida y mantenimiento',
      description:
        'Sitios corporativos, catálogos, cartas QR y operación técnica continua: hosting, despliegues, velocidad y disponibilidad.',
      deliverable: 'Web responsive + gestión de uptime',
      serviceId: 'web-dev',
      iconName: 'web',
    },
    {
      id: 'srv-auto',
      index: '03',
      title: 'Automatización',
      subtitle: 'Procesos sin trabajo repetitivo',
      description:
        'Conectamos formularios, WhatsApp, sistemas de reservas, CRM y hojas internas para que cada solicitud avance sin intervención manual.',
      deliverable: 'Flujos integrados + alertas automáticas',
      serviceId: 'automation',
      iconName: 'automation',
    },
    {
      id: 'srv-brand',
      index: '04',
      title: 'Rediseño de Marca',
      subtitle: 'Identidad clara y funcional',
      description:
        'Actualizamos identidad visual, sistemas de componentes y materiales comerciales con alto contraste y enfoque en conversión.',
      deliverable: 'Sistema visual + kit digital completo',
      serviceId: 'brand-growth',
      iconName: 'brand',
    },
    {
      id: 'srv-seo',
      index: '05',
      title: 'Indexación en Google',
      subtitle: 'SEO técnico verificable',
      description:
        'Configuración de Search Console, sitemaps XML, rastreo limpio, Schema JSON-LD y velocidad Core Web Vitals para aparecer en búsquedas.',
      deliverable: 'Auditoría técnica + marcado estructurado',
      serviceId: 'brand-growth',
      iconName: 'seo',
    },
    {
      id: 'srv-metrics',
      index: '06',
      title: 'Seguimiento de Métricas',
      subtitle: 'Observabilidad real de KPIs',
      description:
        'Medimos clics a WhatsApp, reservas, registros SaaS y formularios con tableros claros para tomar decisiones sobre datos reales.',
      deliverable: 'Instrumentación de eventos + tablero KPI',
      serviceId: 'brand-growth',
      iconName: 'metrics',
    },
    {
      id: 'srv-ads',
      index: '07',
      title: 'Campañas Publicitarias',
      subtitle: 'Adquisición enfocada en retorno',
      description:
        'Planificación y optimización de anuncios en Google y Meta conectados directamente a páginas de aterrizaje rápidas y WhatsApp.',
      deliverable: 'Campañas activas + reportes de ROI',
      serviceId: 'brand-growth',
      iconName: 'ads',
    },
    {
      id: 'srv-training',
      index: '08',
      title: 'Capacitación & Soporte',
      subtitle: 'Autonomía y respaldo continuo',
      description:
        'Entrenamos a tu equipo con guías prácticas para operar cada herramienta con confianza y respaldamos la operación con soporte técnico.',
      deliverable: 'Sesiones en vivo + mantenimiento preventivo',
      serviceId: 'training',
      iconName: 'training',
    },
  ],
  en: [
    {
      id: 'srv-saas',
      index: '01',
      title: 'SaaS Software',
      subtitle: 'Modular B2B products',
      description:
        'Custom multi-tenant SaaS applications engineered around your exact business rules, subscriptions, and operational dashboards.',
      deliverable: 'Scalable SaaS app + admin console',
      serviceId: 'saas',
      iconName: 'saas',
    },
    {
      id: 'srv-web',
      index: '02',
      title: 'Web Development & Management',
      subtitle: 'High-speed build + hosting stewardship',
      description:
        'Business websites, live catalogs, and managed web operations: deployments, uptime monitoring, backups, and performance tuning.',
      deliverable: 'Responsive web + managed hosting',
      serviceId: 'web-dev',
      iconName: 'web',
    },
    {
      id: 'srv-auto',
      index: '03',
      title: 'Automation',
      subtitle: 'Eliminate repetitive manual tasks',
      description:
        'We wire intake forms, WhatsApp flows, booking calendars, CRMs, and internal reporting tools into reliable automated pipelines.',
      deliverable: 'API integrations + instant team alerts',
      serviceId: 'automation',
      iconName: 'automation',
    },
    {
      id: 'srv-brand',
      index: '04',
      title: 'Brand Redesign',
      subtitle: 'Visual direction built to convert',
      description:
        'Crisp identity overhauls, UI design systems, and commercial pitch collateral crafted with accessible contrast and clear voice.',
      deliverable: 'Identity system + reusable UI kit',
      serviceId: 'brand-growth',
      iconName: 'brand',
    },
    {
      id: 'srv-seo',
      index: '05',
      title: 'Google Indexing',
      subtitle: 'Crawlability & technical SEO',
      description:
        'Search Console setup, clean sitemaps, canonical structure, JSON-LD schema, and Core Web Vitals optimization built from day one.',
      deliverable: 'Technical SEO pass + JSON-LD schema',
      serviceId: 'brand-growth',
      iconName: 'seo',
    },
    {
      id: 'srv-metrics',
      index: '06',
      title: 'Metrics Tracking',
      subtitle: 'Decision-ready KPI observability',
      description:
        'Accurate event instrumentation for WhatsApp triggers, bookings, lead submissions, and SaaS activation funnels.',
      deliverable: 'Conversion tracking + KPI dashboard',
      serviceId: 'brand-growth',
      iconName: 'metrics',
    },
    {
      id: 'srv-ads',
      index: '07',
      title: 'Advertising Campaigns',
      subtitle: 'Accountable paid acquisition',
      description:
        'Google and Meta campaign structure, creative variants, and continuous landing-page alignment focused on measurable inquiries.',
      deliverable: 'Managed campaigns + transparent ROI view',
      serviceId: 'brand-growth',
      iconName: 'ads',
    },
    {
      id: 'srv-training',
      index: '08',
      title: 'Training & Support',
      subtitle: 'Real autonomy + technical backup',
      description:
        'Live workshops and step-by-step documentation so your team owns everyday updates, paired with ongoing technical support.',
      deliverable: 'Hands-on training + ongoing maintenance',
      serviceId: 'training',
      iconName: 'training',
    },
  ],
};

export const TESTIMONIAL_DECK_BY_LANG: Record<Lang, TestimonialCardItem[]> = {
  es: [
    {
      id: 'deck-1',
      sector: 'GASTRONOMÍA · MENÚ QR Y WHATSAPP',
      quote:
        'Pasamos de enviar PDFs pesados por chat a tener una carta rápida donde cada mesa consulta precios al día y los pedidos llegan ordenados a WhatsApp.',
      outcomeTag: 'Implementación + Capacitación en 10 días',
      author: 'Impacto en Gastronomía',
      role: 'Operación diaria de restaurante',
      context: 'Actualización autónoma de precios y platos por el propio personal.',
    },
    {
      id: 'deck-2',
      sector: 'CLÍNICAS Y SALUD · CITAS SIN ROCES',
      quote:
        'El agendamiento digital ordenó las reservas por especialidad y redujo las reprogramaciones manuales gracias a confirmaciones automáticas.',
      outcomeTag: 'Agenda en línea + Recordatorios',
      author: 'Impacto en Clínicas',
      role: 'Coordinación de consultorios',
      context: 'Menos mensajes repetidos en recepción y mayor claridad para pacientes.',
    },
    {
      id: 'deck-3',
      sector: 'SOFTWARE SAAS B2B · PRODUCTO MODULAR',
      quote:
        'Dejamos de depender de planillas dispersas: ahora el equipo administrativo y cada cliente ven métricas e historial en una misma plataforma web.',
      outcomeTag: 'SaaS Multiusuario + Panel Admin',
      author: 'Impacto en Equipos B2B',
      role: 'Dirección operativa y ventas',
      context: 'Flujo unificado con alertas automáticas y trazabilidad de principio a fin.',
    },
    {
      id: 'deck-4',
      sector: 'HOTELERÍA Y TURISMO · VISIBILIDAD GOOGLE',
      quote:
        'El rediseño web mejoró la presentación de habitaciones y paquetes, y con la indexación técnica en Google empezaron a llegar consultas directas.',
      outcomeTag: 'Rediseño + Indexación Google + Ads',
      author: 'Impacto en Turismo y Hotelería',
      role: 'Reservas directas y canal comercial',
      context: 'Medición exacta de cada clic hacia WhatsApp y formulario de cotización.',
    },
    {
      id: 'deck-5',
      sector: 'COMERCIO Y PYMES · AUTONOMÍA REAL',
      quote:
        'Lo que más valoramos de witt es que no nos entregaron un sistema cerrado: nos enseñaron paso a paso cómo editar nuestro catálogo y seguir creciendo.',
      outcomeTag: 'Desarrollar · Implementar · Capacitar',
      author: 'Impacto en PyMEs',
      role: 'Equipos emprendedores',
      context: 'Respaldo continuo de soporte web cuando hace falta escalar.',
    },
  ],
  en: [
    {
      id: 'deck-1',
      sector: 'GASTRONOMY · QR MENU & WHATSAPP',
      quote:
        'We moved from sending heavy PDF menus to a fast mobile catalog where diners browse live items and orders reach WhatsApp pre-structured.',
      outcomeTag: 'Built + Team Trained in 10 Days',
      author: 'Food & Beverage Workflow',
      role: 'Daily restaurant floor operations',
      context: 'Staff edits specials and pricing independently without waiting on tickets.',
    },
    {
      id: 'deck-2',
      sector: 'CLINICS & HEALTHCARE · BOOKING FLOW',
      quote:
        'Digital scheduling organized appointments by specialist and cut manual back-and-forth through automated reminders.',
      outcomeTag: 'Online Booking + Auto Reminders',
      author: 'Clinic Operations Workflow',
      role: 'Patient coordination desk',
      context: 'Cleaner daily calendar and faster confirmations for patients.',
    },
    {
      id: 'deck-3',
      sector: 'B2B SAAS · MODULAR PLATFORM',
      quote:
        'Instead of juggling scattered spreadsheets, both our internal ops team and clients track metrics and requests in one shared SaaS workspace.',
      outcomeTag: 'Multi-Tenant SaaS + KPI View',
      author: 'B2B Software Workflow',
      role: 'Operations & product leadership',
      context: 'Unified webhooks, permissions, and reliable event observability.',
    },
    {
      id: 'deck-4',
      sector: 'HOSPITALITY & TOURISM · GOOGLE VISIBILITY',
      quote:
        'Refreshing our website structure and fixing technical Google indexing brought cleaner direct booking inquiries tracked end to end.',
      outcomeTag: 'Redesign + Google Indexing + Ads',
      author: 'Hospitality Growth Workflow',
      role: 'Direct reservations channel',
      context: 'Clear attribution from search click straight through WhatsApp.',
    },
    {
      id: 'deck-5',
      sector: 'RETAIL & SMBs · REAL AUTONOMY',
      quote:
        'What sets witt apart is never handing over a black box: they walked our team through every screen so we stay self-sufficient.',
      outcomeTag: 'Develop · Implement · Train',
      author: 'SMB Enablement Workflow',
      role: 'Growing business owners',
      context: 'Backed by responsive technical support whenever we add new lines.',
    },
  ],
};
