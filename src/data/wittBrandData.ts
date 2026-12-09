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
  UseCaseCardItem,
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

const sanitizeDigits = (raw?: string): string => {
  const digits = (raw ?? '').replace(/\D/g, '');
  return digits.length >= 8 ? digits : '59176114288';
};

const formatDisplayPhone = (digits: string): string => {
  if (digits === '59176114288') return '+591 76114288';
  return digits.startsWith('+') ? digits : `+${digits}`;
};

/**
 * Modular toggle for Service 04 ("Diseño e identidad de marca").
 * Flip to `false` if founders prefer focusing exclusively on software, web, automation, and visibility.
 */
export const ENABLE_BRAND_SERVICE = true;

export const WITT_WHATSAPP_CONTACTS: WhatsAppContact[] = [
  {
    id: 'majo',
    name: 'Majo Iriarte',
    roleShort: {
      es: 'Implementación y Acompañamiento',
      en: 'Implementation & Guidance',
    },
    digits: '59176114288',
    display: '+591 76114288',
  },
  {
    id: 'ricardo',
    name: 'Ricardo Rivero',
    roleShort: {
      es: 'Desarrollo de Software y Automatización',
      en: 'Software Development & Automation',
    },
    digits: '59177126257',
    display: '+591 77126257',
  },
  {
    id: 'laura',
    name: 'Laura Ledezma',
    roleShort: {
      es: 'Diseño y Comunicación Visual',
      en: 'Design & Visual Communication',
    },
    digits: '59173422625',
    display: '+591 73422625',
  },
  {
    id: 'ivan',
    name: 'Ivan Mancilla',
    roleShort: {
      es: 'Visibilidad y Educación Digital',
      en: 'Digital Visibility & Training',
    },
    digits: '59172878330',
    display: '+591 72878330',
  },
];

const CORPORATE_WHATSAPP_DIGITS = sanitizeDigits(import.meta.env.VITE_WHATSAPP_NUMBER);

export const WITT_BRAND_CONFIG = {
  brand: 'witt',
  expansion: 'Whatever It Takes',
  domain: 'wittdev.com',
  siteUrl: (import.meta.env.VITE_SITE_URL || 'https://wittdev.com').trim().replace(/\/+$/, ''),
  whatsappNumber: CORPORATE_WHATSAPP_DIGITS,
  whatsappDisplay: formatDisplayPhone(CORPORATE_WHATSAPP_DIGITS),
  email: 'info@wittdev.com',
  foundersEmail: 'fundadores@wittdev.com',
  contactEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || '',
  social: {
    instagram: cleanOptionalUrl(import.meta.env.VITE_INSTAGRAM_URL),
    facebook: cleanOptionalUrl(import.meta.env.VITE_FACEBOOK_URL),
    linkedin: cleanOptionalUrl(import.meta.env.VITE_LINKEDIN_URL),
    github: cleanOptionalUrl(import.meta.env.VITE_GITHUB_URL),
  },
  location: {
    es: 'Latinoamérica · Atención digital',
    en: 'Latin America · Digital attention',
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
      role: 'COFUNDADORA · DISEÑO Y COMUNICACIÓN VISUAL',
      specialty:
        'Diseña identidades visuales, experiencias web y campañas para fortalecer la imagen y presencia digital de los negocios.',
      bio: 'Diseña identidades visuales, experiencias web y campañas para fortalecer la imagen y presencia digital de los negocios.',
      professionalProfile:
        'Especialista en diseño gráfico, sistemas visuales y comunicación digital enfocada en que cada empresa proyecte claridad y confianza desde el primer contacto.',
      contribution:
        'Lidera el diseño de marca, la experiencia visual de sitios y catálogos y la creatividad de campañas digitales orientadas a conectar con clientes.',
      pillars: ['Identidad Visual', 'Experiencias Web', 'Campañas Digitales'],
      workPhilosophy:
        'Un buen diseño no busca adornar por adornar: ordena el mensaje, transmite confianza y hace evidente por qué elegir tu negocio.',
      image: wittAsset('images/witt/team/laura-ledezma.webp?v=20261205'),
      email: 'laura@wittdev.com',
      whatsappDigits: '59173422625',
      whatsappDisplay: '+591 73422625',
    },
    {
      id: 'majo',
      name: 'Majo Iriarte',
      fullName: 'Majo Iriarte',
      role: 'COFUNDADORA · IMPLEMENTACIÓN Y ACOMPAÑAMIENTO',
      specialty:
        'Acompaña a los negocios en la implementación y gestión de sus herramientas digitales, facilitando su aprendizaje y uso cotidiano.',
      bio: 'Acompaña a los negocios en la implementación y gestión de sus herramientas digitales, facilitando su aprendizaje y uso cotidiano.',
      professionalProfile:
        'Especialista en adopción tecnológica, gestión de proyectos digitales y acompañamiento cercano para equipos comerciales y operativos.',
      contribution:
        'Coordina la puesta en marcha de cada solución en el día a día del cliente y dirige las sesiones de capacitación y soporte continuo.',
      pillars: ['Implementación', 'Acompañamiento', 'Capacitación'],
      workPhilosophy:
        'La mejor herramienta digital es la que tu equipo domina sin miedo y utiliza con tranquilidad todos los días.',
      image: wittAsset('images/witt/team/majo-iriarte.webp'),
      email: 'majo@wittdev.com',
      whatsappDigits: '59176114288',
      whatsappDisplay: '+591 76114288',
    },
    {
      id: 'ricardo',
      name: 'Ricardo Rivero',
      fullName: 'Ricardo Rivero',
      role: 'COFUNDADOR · DESARROLLO DE SOFTWARE Y AUTOMATIZACIÓN',
      specialty:
        'Desarrolla sitios web, sistemas y aplicaciones que ayudan a los negocios a organizar sus procesos y reducir tareas manuales.',
      bio: 'Desarrolla sitios web, sistemas y aplicaciones que ayudan a los negocios a organizar sus procesos y reducir tareas manuales.',
      professionalProfile:
        'Ingeniero de software enfocado en construir herramientas web confiables, sistemas de gestión, agendas de citas y automatizaciones prácticas.',
      contribution:
        'Diseña y construye la estructura de cada sitio web, aplicación a medida e integración automática para que todo funcione de forma ordenada.',
      pillars: ['Sitios Web', 'Sistemas a Medida', 'Automatización'],
      workPhilosophy:
        'La tecnología cumple su propósito cuando elimina trabajo repetitivo y te devuelve horas reales para enfocarte en tus clientes.',
      image: wittAsset('images/witt/team/ricardo-rivero.webp'),
      email: 'ricardo@wittdev.com',
      whatsappDigits: '59177126257',
      whatsappDisplay: '+591 77126257',
    },
    {
      id: 'ivan',
      name: 'Teacher Ivan',
      fullName: 'Ivan Mancilla',
      role: 'COFUNDADOR · VISIBILIDAD Y EDUCACIÓN DIGITAL',
      specialty:
        'Ayuda a los negocios a mejorar su presencia en Google, comprender sus resultados digitales y aprovechar sus herramientas mediante la capacitación.',
      bio: 'Ayuda a los negocios a mejorar su presencia en Google, comprender sus resultados digitales y aprovechar sus herramientas mediante la capacitación.',
      professionalProfile:
        'Educador y especialista en visibilidad en buscadores, medición de resultados digitales y formación práctica para empresas y equipos.',
      contribution:
        'Prepara la presencia de cada proyecto en Google, traduce métricas en reportes claros y crea guías de aprendizaje pensadas para personas no técnicas.',
      pillars: ['Visibilidad en Google', 'Analítica Digital', 'Educación Digital'],
      workPhilosophy:
        'No necesitas ser experto en tecnología para tomar buenas decisiones digitales: necesitas información clara y alguien que te la explique directo.',
      image: wittAsset('images/witt/team/teacher-ivan.webp?v=20261205'),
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
      role: 'CO-FOUNDER · DESIGN & VISUAL COMMUNICATION',
      specialty:
        'Designs visual identities, web experiences, and digital campaigns that strengthen how businesses present themselves online.',
      bio: 'Designs visual identities, web experiences, and digital campaigns that strengthen how businesses present themselves online.',
      professionalProfile:
        'Visual designer and digital communication specialist focused on helping businesses communicate clearly and earn trust from the first visit.',
      contribution:
        'Leads visual identity creation, web and catalog interfaces, and advertising creative designed to connect businesses with real customers.',
      pillars: ['Visual Identity', 'Web Experiences', 'Digital Campaigns'],
      workPhilosophy:
        'Great design is never decoration for its own sake—it organizes your message, builds trust, and makes your value obvious.',
      image: wittAsset('images/witt/team/laura-ledezma.webp?v=20261205'),
      email: 'laura@wittdev.com',
      whatsappDigits: '59173422625',
      whatsappDisplay: '+591 73422625',
    },
    {
      id: 'majo',
      name: 'Majo Iriarte',
      fullName: 'Majo Iriarte',
      role: 'CO-FOUNDER · IMPLEMENTATION & CLIENT GUIDANCE',
      specialty:
        'Guides businesses through launching and managing their digital tools, making everyday learning and adoption straightforward.',
      bio: 'Guides businesses through launching and managing their digital tools, making everyday learning and adoption straightforward.',
      professionalProfile:
        'Digital adoption and project coordination specialist dedicated to smooth onboarding and approachable support for non-technical teams.',
      contribution:
        'Coordinates how each tool fits into the client’s daily workflow and leads hands-on training and ongoing customer support.',
      pillars: ['Implementation', 'Client Guidance', 'Team Training'],
      workPhilosophy:
        'The best digital tool is the one your team feels comfortable opening and using confidently every single day.',
      image: wittAsset('images/witt/team/majo-iriarte.webp'),
      email: 'majo@wittdev.com',
      whatsappDigits: '59176114288',
      whatsappDisplay: '+591 76114288',
    },
    {
      id: 'ricardo',
      name: 'Ricardo Rivero',
      fullName: 'Ricardo Rivero',
      role: 'CO-FOUNDER · SOFTWARE DEVELOPMENT & AUTOMATION',
      specialty:
        'Builds websites, custom systems, and applications that help businesses organize workflows and cut down on manual work.',
      bio: 'Builds websites, custom systems, and applications that help businesses organize workflows and cut down on manual work.',
      professionalProfile:
        'Software builder specialized in dependable websites, business management platforms, online booking flows, and practical automations.',
      contribution:
        'Architects and builds websites, custom applications, and connected workflows so business operations stay organized.',
      pillars: ['Websites', 'Custom Systems', 'Process Automation'],
      workPhilosophy:
        'Technology does its job when it removes repetitive tasks and gives your team real time back for your customers.',
      image: wittAsset('images/witt/team/ricardo-rivero.webp'),
      email: 'ricardo@wittdev.com',
      whatsappDigits: '59177126257',
      whatsappDisplay: '+591 77126257',
    },
    {
      id: 'ivan',
      name: 'Teacher Ivan',
      fullName: 'Ivan Mancilla',
      role: 'CO-FOUNDER · DIGITAL VISIBILITY & EDUCATION',
      specialty:
        'Helps businesses strengthen their presence on Google, understand their digital results, and get full value through training.',
      bio: 'Helps businesses strengthen their presence on Google, understand their digital results, and get full value through training.',
      professionalProfile:
        'Educator and search visibility specialist focused on clear digital reporting, Google discoverability, and accessible staff learning.',
      contribution:
        'Prepares websites so customers can find them on Google, turns results into readable reports, and builds clear training guides.',
      pillars: ['Google Visibility', 'Digital Analytics', 'Digital Education'],
      workPhilosophy:
        'You should not need a technical degree to make smart digital decisions—you need clear information and straightforward teaching.',
      image: wittAsset('images/witt/team/teacher-ivan.webp?v=20261205'),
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
        'Creamos sitios web, catálogos, menús digitales, sistemas de reservas, aplicaciones a medida y automatizaciones pensadas para el funcionamiento concreto de tu negocio.',
      highlights: ['Sitios web y catálogos', 'Reservas, citas y gestión', 'Automatización de procesos'],
    },
    {
      index: '02',
      title: 'Implementar',
      subtitle: 'Integración ordenada en la operación diaria',
      description:
        'Dejamos cada herramienta conectada con WhatsApp, buscadores, reportes claros y canales comerciales sin interrumpir el ritmo de trabajo de tu equipo.',
      highlights: ['Conexión con WhatsApp', 'Visibilidad en Google', 'Medición y publicidad'],
    },
    {
      index: '03',
      title: 'Capacitar y Soportar',
      subtitle: 'Gestionar tus propias herramientas con respaldo',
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
        'We build websites, digital catalogs, QR menus, booking and appointment tools, custom business applications, and automations aligned to how your company actually works.',
      highlights: ['Websites & catalogs', 'Bookings & management systems', 'Process automation'],
    },
    {
      index: '02',
      title: 'Implement',
      subtitle: 'Smooth integration into daily workflows',
      description:
        'Every solution starts working alongside WhatsApp, Google search visibility, clear analytics reports, and customer touchpoints without disrupting your daily routine.',
      highlights: ['WhatsApp connection', 'Google visibility', 'Analytics & digital ads'],
    },
    {
      index: '03',
      title: 'Train & Support',
      subtitle: 'Manage your own tools with ongoing support',
      description:
        'Your relationship with witt never stops at launch: we train your staff with clear guides so they manage their own tools comfortably, backed by proactive support.',
      highlights: ['Hands-on training', 'Clear user guides', 'Ongoing maintenance'],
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
    'Capacitación y aprendizaje',
  ],
  en: [
    'Determination',
    'Applied Innovation',
    'Professionalism',
    'Approachability',
    'Efficiency',
    'Adaptability',
    'Training & Learning',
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
      recommendedTools: ['Menú digital QR', 'Pedidos vía WhatsApp', 'Visibilidad en Google'],
    },
    {
      id: 'hoteleria',
      name: 'Hotelería',
      examples: 'Hoteles, alojamientos y hospedajes boutique',
      needsSolved:
        'Presencia web sólida, canales de consulta o reservas directas y respuestas automatizadas para huéspedes.',
      recommendedTools: ['Sitio web y reservas', 'Catálogo de habitaciones', 'Notificaciones'],
    },
    {
      id: 'salud',
      name: 'Clínicas y Salud',
      examples: 'Clínicas, centros médicos y consultorios profesionales',
      needsSolved:
        'Agendamiento ordenado de citas, recordatorios automáticos y directorio claro de especialidades y médicos.',
      recommendedTools: ['Agenda digital', 'Recordatorios automáticos', 'Sitio informativo'],
    },
    {
      id: 'educacion',
      name: 'Educación',
      examples: 'Colegios, universidades e instituciones educativas',
      needsSolved:
        'Portales claros de cursos e inscripciones, automatización de solicitudes de información y capacitación al equipo.',
      recommendedTools: ['Sitio institucional', 'Inscripciones en línea', 'Capacitación interna'],
    },
    {
      id: 'turismo',
      name: 'Turismo',
      examples: 'Agencias de viaje y operadores turísticos',
      needsSolved:
        'Catálogos visuales de paquetes y rutas, solicitudes rápidas por WhatsApp y publicidad digital medible.',
      recommendedTools: ['Catálogo de experiencias', 'Solicitudes de reserva', 'Publicidad y reportes'],
    },
    {
      id: 'comercio',
      name: 'Comercio y PyMEs',
      examples: 'Tiendas, emprendedores y negocios locales',
      needsSolved:
        'Profesionalizar la presencia digital, mostrar productos con claridad y centralizar consultas en un solo flujo.',
      recommendedTools: ['Catálogo interactivo', 'Identidad visual', 'Automatización comercial'],
    },
    {
      id: 'deportes',
      name: 'Centros Deportivos',
      examples: 'Gimnasios, centros de entrenamiento y clubes',
      needsSolved:
        'Reserva de clases o canchas, gestión ordenada de membresías y seguimiento de nuevos inscritos.',
      recommendedTools: ['Membresías y horarios', 'Reserva de clases', 'Reportes de actividad'],
    },
    {
      id: 'b2b-saas',
      name: 'Empresas y Sistemas a Medida',
      examples: 'Empresas de servicios, equipos internos y negocios en crecimiento',
      needsSolved:
        'Sistemas web adaptados a tu operación, procesos conectados, visibilidad en Google, analítica clara y publicidad digital.',
      recommendedTools: ['Sistemas de gestión', 'Procesos conectados', 'Visibilidad y Analítica'],
    },
  ],
  en: [
    {
      id: 'gastronomia',
      name: 'Gastronomy',
      examples: 'Restaurants, coffee shops & food brands',
      needsSolved:
        'Instantly editable QR digital menus, streamlined WhatsApp ordering, and crisp local visibility on Google.',
      recommendedTools: ['QR Digital Menu', 'WhatsApp Orders', 'Google Visibility'],
    },
    {
      id: 'hoteleria',
      name: 'Hospitality',
      examples: 'Hotels, lodges & boutique stays',
      needsSolved:
        'Trust-building web presence, direct booking inquiry flows, and automated guest notifications.',
      recommendedTools: ['Website & Bookings', 'Room Catalog', 'Automated Inquiries'],
    },
    {
      id: 'salud',
      name: 'Clinics & Healthcare',
      examples: 'Clinics, care centers & private practices',
      needsSolved:
        'Structured appointment scheduling, automated patient reminders, and clear specialist directories.',
      recommendedTools: ['Digital Calendar', 'Auto Reminders', 'Clinic Website'],
    },
    {
      id: 'educacion',
      name: 'Education',
      examples: 'Schools, academies & training institutes',
      needsSolved:
        'Clear course and enrollment portals, automated inquiry routing, and staff training for easy updates.',
      recommendedTools: ['Institutional Website', 'Online Enrollment', 'Staff Training'],
    },
    {
      id: 'turismo',
      name: 'Tourism',
      examples: 'Travel agencies & tour operators',
      needsSolved:
        'Visual itinerary catalogs, instant WhatsApp quote requests, and measurable seasonal ad campaigns.',
      recommendedTools: ['Tour Catalog', 'Booking Requests', 'Ads & Reports'],
    },
    {
      id: 'comercio',
      name: 'Retail & Small Business',
      examples: 'Shops, entrepreneurs & growing local brands',
      needsSolved:
        'Professional digital presence, mobile product catalogs, and simplified customer inquiry management.',
      recommendedTools: ['Digital Catalog', 'Visual Identity', 'Sales Automation'],
    },
    {
      id: 'deportes',
      name: 'Sports Centers',
      examples: 'Gyms, training facilities & sports clubs',
      needsSolved:
        'Class and court booking flows, organized membership tracking, and simpler customer renewals.',
      recommendedTools: ['Memberships & Schedules', 'Class Bookings', 'Activity Reports'],
    },
    {
      id: 'b2b-saas',
      name: 'Business & Custom Systems',
      examples: 'Service companies & growing organizations',
      needsSolved:
        'Custom management applications, connected workflows, website care, Google visibility, and digital analytics.',
      recommendedTools: ['Management Systems', 'Connected Workflows', 'Visibility & Analytics'],
    },
  ],
};

export const PRINCIPLES_BY_LANG: Record<Lang, OfficePrinciple[]> = {
  es: [
    {
      number: '01',
      title: 'LA TECNOLOGÍA DEBE RESOLVER, NO COMPLICAR',
      description:
        'No creemos en sumar complejidad técnica solo para sonar sofisticados. Escuchamos cómo trabaja tu equipo desde el inicio para diseñar la herramienta exacta que sí van a usar todos los días.',
      tag: 'Soluciones prácticas',
    },
    {
      number: '02',
      title: 'DESARROLLAMOS Y ENSEÑAMOS A USARLO',
      description:
        'Un proyecto de witt no termina el día que se publica la web o el sistema. Capacitamos a tu personal con guías comprensibles para gestionar tus propias herramientas sin depender de terceros para cada cambio.',
      tag: 'Capacitación y aprendizaje',
    },
    {
      number: '03',
      title: 'DISEÑO SIN ESTRATEGIA ES SOLO DECORACIÓN',
      description:
        'Cuidamos cada detalle visual, pero siempre conectado a objetivos concretos: carga rápida, visibilidad en Google, medición clara de resultados y conversión directa.',
      tag: 'Resultados claros',
    },
    {
      number: '04',
      title: 'CERO PROMESAS VACÍAS, MÁXIMA EJECUCIÓN',
      description:
        'Whatever It Takes significa compromiso real y comunicación honesta sin rodeos. Mostramos avances claros, explicamos cada paso en lenguaje cotidiano y respaldamos lo implementado con soporte continuo.',
      tag: 'Compromiso Whatever It Takes',
    },
  ],
  en: [
    {
      number: '01',
      title: 'TECHNOLOGY SHOULD SOLVE, NOT COMPLICATE',
      description:
        'We never add technical complexity just to sound impressive. We understand how your business works first so every website, booking flow, or system gets used comfortably every day.',
      tag: 'Practical engineering',
    },
    {
      number: '02',
      title: 'WE BUILD IT AND TRAIN YOUR TEAM',
      description:
        'Launch day is not the finish line. We provide hands-on training and clear guides so your staff understands and manages your own tools comfortably.',
      tag: 'Training & learning',
    },
    {
      number: '03',
      title: 'DESIGN WITHOUT STRATEGY IS JUST DECOR',
      description:
        'We care deeply about bold, clean design—paired directly with fast loading speeds, Google visibility, clear results tracking, and direct customer contact.',
      tag: 'Clear outcomes',
    },
    {
      number: '04',
      title: 'ZERO HYPE, RELENTLESS EXECUTION',
      description:
        'Whatever It Takes means honest communication, realistic schedules, and four founders staying accountable through development, training, and ongoing support.',
      tag: 'Whatever It Takes',
    },
  ],
};

export const CAPABILITIES_BY_LANG: Record<Lang, CapabilityTag[]> = {
  es: [
    {
      id: 'cap-web',
      label: 'Desarrollo y gestión web',
      serviceId: 'web-dev',
      category: 'Presencia Digital',
      detail:
        'Sitios web claros, rápidos y adaptados a celular para presentar tu negocio de forma profesional.',
      deliverable: 'Sitios web + funcionamiento continuo + conexión directa a WhatsApp',
    },
    {
      id: 'cap-menus',
      label: 'Catálogos y Menús QR',
      serviceId: 'catalogs-menus',
      category: 'Gastronomía y Comercio',
      detail:
        'Cartas QR y catálogos de productos fáciles de actualizar para restaurantes, tiendas y servicios.',
      deliverable: 'Catálogo interactivo con envío de pedidos por WhatsApp',
    },
    {
      id: 'cap-booking',
      label: 'Reservas y Agendamiento',
      serviceId: 'booking-scheduling',
      category: 'Atención a Clientes',
      detail:
        'Sistemas de citas y reservas en línea pensados para clínicas, hoteles, turismo y centros deportivos.',
      deliverable: 'Agenda digital + confirmaciones automáticas + control de horarios',
    },
    {
      id: 'cap-auto',
      label: 'Automatización de procesos',
      serviceId: 'automation',
      category: 'Ahorro de Tiempo',
      detail:
        'Conectamos tus herramientas para ahorrar tiempo, evitar errores manuales y agilizar la atención en tu negocio.',
      deliverable: 'Procesos conectados + notificaciones automáticas + integraciones',
    },
    {
      id: 'cap-saas',
      label: 'Sistemas y aplicaciones a medida',
      serviceId: 'saas',
      category: 'Organización Empresarial',
      detail:
        'Sistemas y aplicaciones web para organizar tu negocio, gestionar clientes y centralizar la información en una sola plataforma.',
      deliverable: 'Plataforma web + panel de administración + gestión ordenada',
    },
    {
      id: 'cap-training',
      label: 'Capacitación y soporte',
      serviceId: 'training',
      category: 'Acompañamiento',
      detail:
        'Enseñamos a tu equipo a utilizar y gestionar sus herramientas con formación práctica, guías y soporte técnico.',
      deliverable: 'Sesiones prácticas en vivo + guías + soporte técnico',
    },
    {
      id: 'cap-support',
      label: 'Disponibilidad y cuidado web',
      serviceId: 'support',
      category: 'Continuidad',
      detail:
        'Cuidado técnico, actualizaciones, copias de seguridad y monitoreo para que tus herramientas sigan funcionando bien.',
      deliverable: 'Mantenimiento preventivo + respaldos + gestión web',
    },
    {
      id: 'cap-brand',
      label: 'Diseño e identidad de marca',
      serviceId: 'brand-growth',
      category: 'Identidad Visual',
      detail:
        'Creamos y renovamos identidades visuales para que tu negocio comunique quién es y transmita confianza en todos sus canales.',
      deliverable: 'Logotipos + identidad visual + materiales de marca',
    },
    {
      id: 'cap-google',
      label: 'Visibilidad en Google',
      serviceId: 'brand-growth',
      category: 'Buscadores',
      detail:
        'Preparamos tu sitio web para facilitar que Google y los buscadores actuales encuentren y comprendan tu contenido.',
      deliverable: 'Optimización en buscadores + indexación + seguimiento',
    },
    {
      id: 'cap-metrics',
      label: 'Analítica y medición digital',
      serviceId: 'brand-growth',
      category: 'Decisiones Claras',
      detail:
        'Te ayudamos a conocer cuántas visitas recibes y cómo interactúan las personas con tus herramientas digitales.',
      deliverable: 'Visitas + seguimiento de interacciones + reportes claros',
    },
    {
      id: 'cap-ads',
      label: 'Publicidad digital',
      serviceId: 'brand-growth',
      category: 'Alcance Comercial',
      detail:
        'Planificamos y gestionamos campañas publicitarias en Google, Facebook e Instagram para llegar a más personas.',
      deliverable: 'Google Ads + Meta Ads + seguimiento de campañas',
    },
    {
      id: 'cap-wa',
      label: 'Atención ordenada por WhatsApp',
      serviceId: 'automation',
      category: 'Contacto Directo',
      detail:
        'Mensajes iniciales claros por servicio para responder rápido y organizar mejor cada consulta entrante.',
      deliverable: 'Enlaces por servicio + orden de atención inicial',
    },
  ],
  en: [
    {
      id: 'cap-web',
      label: 'Web Development & Management',
      serviceId: 'web-dev',
      category: 'Digital Presence',
      detail:
        'Fast, mobile-friendly websites engineered to present your business professionally on any device.',
      deliverable: 'Websites + reliable care + direct WhatsApp contact',
    },
    {
      id: 'cap-menus',
      label: 'Digital Catalogs & QR Menus',
      serviceId: 'catalogs-menus',
      category: 'Food & Retail',
      detail:
        'Self-editable product catalogs and restaurant QR menus built for effortless mobile browsing.',
      deliverable: 'Interactive catalog + WhatsApp order routing',
    },
    {
      id: 'cap-booking',
      label: 'Booking & Scheduling Systems',
      serviceId: 'booking-scheduling',
      category: 'Client Service',
      detail:
        'Online appointment and reservation workflows tailored to clinics, hotels, tours, and gyms.',
      deliverable: 'Digital calendar + automatic reminders + slot organization',
    },
    {
      id: 'cap-auto',
      label: 'Process Automation',
      serviceId: 'automation',
      category: 'Time Savings',
      detail:
        'We connect your tools and automate operational tasks to save time, reduce manual errors, and speed up customer replies.',
      deliverable: 'Connected workflows + automatic notifications + integrations',
    },
    {
      id: 'cap-saas',
      label: 'Custom Systems & Applications',
      serviceId: 'saas',
      category: 'Business Organization',
      detail:
        'Web systems and applications built to organize your business, manage clients, or centralize information in one place.',
      deliverable: 'Web platform + management dashboard + structured records',
    },
    {
      id: 'cap-training',
      label: 'Training & Support',
      serviceId: 'training',
      category: 'Enablement',
      detail:
        'We teach your team to use and manage your digital tools with confidence through practical sessions, guides, and tech support.',
      deliverable: 'Live sessions + clear guides + technical support',
    },
    {
      id: 'cap-support',
      label: 'Website Care & Reliability',
      serviceId: 'support',
      category: 'Continuity',
      detail:
        'Ongoing updates, backups, and availability monitoring so your business tools keep running smoothly.',
      deliverable: 'Preventive care + backups + web maintenance',
    },
    {
      id: 'cap-brand',
      label: 'Brand Design & Identity',
      serviceId: 'brand-growth',
      category: 'Visual Identity',
      detail:
        'We create or refresh visual identities so your business communicates clearly and projects trust across every channel.',
      deliverable: 'Logos + visual identity + brand materials',
    },
    {
      id: 'cap-google',
      label: 'Google Visibility',
      serviceId: 'brand-growth',
      category: 'Search Presence',
      detail:
        'We prepare and optimize your website so Google and modern search engines easily find and understand your content.',
      deliverable: 'Search optimization + indexing setup + monitoring',
    },
    {
      id: 'cap-metrics',
      label: 'Digital Analytics & Measurement',
      serviceId: 'brand-growth',
      category: 'Clear Decisions',
      detail:
        'We help you see how people interact with your digital tools, how many visits you receive, and where you can improve.',
      deliverable: 'Visits + interaction tracking + clear reports',
    },
    {
      id: 'cap-ads',
      label: 'Digital Advertising',
      serviceId: 'brand-growth',
      category: 'Reach Customers',
      detail:
        'We plan and manage Google, Facebook, and Instagram ad campaigns to connect your business with new potential customers.',
      deliverable: 'Google Ads + Meta Ads + campaign tracking',
    },
    {
      id: 'cap-wa',
      label: 'Structured WhatsApp Intake',
      serviceId: 'automation',
      category: 'Direct Contact',
      detail:
        'Pre-filled service inquiry messages that speed up replies and organize incoming requests.',
      deliverable: 'Service-specific WhatsApp links + clean intake',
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
      caption: 'Menos tareas repetitivas mediante agendas digitales y procesos conectados.',
      image: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
    },
    {
      id: 'btw-4',
      title: 'Desarrollar · Implementar · Capacitar',
      category: 'METODOLOGÍA WITT',
      caption: 'Acompañamos a tu equipo con guías prácticas para gestionar sus propias herramientas.',
      image: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
    },
    {
      id: 'btw-5',
      title: 'Diagnóstico y propuesta comercial',
      category: 'ESTRATEGIA CLARA',
      caption: 'Alcance concreto, conversación honesta y próximos pasos definidos desde el día uno.',
      image: wittAsset('images/witt/editorial/brand-proposal.webp'),
    },
    {
      id: 'btw-6',
      title: 'Visibilidad en Google, analítica y campañas',
      category: 'CRECIMIENTO DIGITAL',
      caption: 'Presencia en buscadores, reportes comprensibles y publicidad digital ordenada.',
      image: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
    },
  ],
  en: [
    {
      id: 'btw-1',
      title: 'Websites, Catalogs & QR Menus',
      category: 'WEB SOLUTIONS',
      caption: 'Fast mobile experiences for food, hospitality, and retail wired straight to WhatsApp.',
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
      title: 'Bookings & Process Automation',
      category: 'DIGITAL WORKFLOWS',
      caption: 'Fewer repetitive tasks through connected calendars and automatic notifications.',
      image: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
    },
    {
      id: 'btw-4',
      title: 'Develop · Implement · Train',
      category: 'WITT METHODOLOGY',
      caption: 'We train your team with practical guides so they manage their own tools confidently.',
      image: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
    },
    {
      id: 'btw-5',
      title: 'Clear Scope & Proposal',
      category: 'TRANSPARENT PLANNING',
      caption: 'Clear deliverables, honest guidance, and defined next steps from day one.',
      image: wittAsset('images/witt/editorial/brand-proposal.webp'),
    },
    {
      id: 'btw-6',
      title: 'Google Visibility, Analytics & Ads',
      category: 'DIGITAL GROWTH',
      caption: 'Search visibility, readable reports, and structured digital advertising.',
      image: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
    },
  ],
};

export const FAQS_BY_LANG: Record<Lang, FaqItem[]> = {
  es: [
    {
      id: 'faq-1',
      question: '¿Cuánto cuesta desarrollar una solución digital?',
      answer:
        'El costo depende de las necesidades de tu negocio, las funcionalidades y el alcance del proyecto. Primero conocemos lo que necesitas y después preparamos una propuesta con los servicios, costos y condiciones correspondientes, para que puedas decidir antes de comenzar.',
    },
    {
      id: 'faq-2',
      question: '¿Cuánto tiempo tarda un proyecto?',
      answer:
        'Cada proyecto tiene necesidades diferentes. El tiempo de desarrollo depende de su complejidad, las funcionalidades y la información necesaria para llevarlo a cabo. Antes de comenzar, definimos contigo un plazo estimado y las etapas del proyecto.',
    },
    {
      id: 'faq-3',
      question: '¿Cómo empezamos un proyecto con witt?',
      answer:
        'Todo comienza con una conversación. Nos cuentas qué necesitas, conocemos tu negocio y exploramos las posibles soluciones. Después, definimos el alcance, los tiempos y los costos. Una vez aprobada la propuesta, comenzamos a trabajar contigo.',
    },
    {
      id: 'faq-4',
      question: '¿Necesito saber de tecnología para trabajar con witt?',
      answer:
        'No. Solo necesitas contarnos cómo funciona tu negocio y qué te gustaría mejorar. Nosotros nos encargamos de la parte tecnológica, te explicamos las opciones y te enseñamos a utilizar las herramientas que implementamos.',
    },
    {
      id: 'faq-5',
      question: '¿Pueden mejorar una página web o sistema que ya tengo?',
      answer:
        'Sí. Podemos evaluar las herramientas que ya utilizas e identificar oportunidades de mejora en su diseño, funcionamiento o facilidad de uso. Dependiendo de su estado, te recomendaremos mejorarlas, integrarlas con otras herramientas o desarrollar una nueva solución.',
    },
    {
      id: 'faq-6',
      question: '¿Podré gestionar mis herramientas sin depender de witt?',
      answer:
        'Ese es uno de nuestros objetivos. Diseñamos soluciones pensando en su facilidad de uso y te enseñamos a realizar las tareas que correspondan a tu negocio, como actualizar información, gestionar productos o administrar reservas. Para los cambios técnicos más complejos, puedes contar con nuestro servicio de soporte.',
    },
    {
      id: 'faq-7',
      question: '¿Existen costos mensuales después de la entrega?',
      answer:
        'Depende de la solución contratada. Algunos proyectos requieren servicios adicionales, como alojamiento web, renovación de dominios, licencias, mantenimiento o suscripciones. Los costos recurrentes aplicables se detallan en la propuesta comercial antes de iniciar el proyecto.',
    },
    {
      id: 'faq-8',
      question: '¿Qué sucede si necesito ayuda después de la entrega?',
      answer:
        'Contamos con servicios de soporte y mantenimiento para ayudarte a resolver inconvenientes, realizar actualizaciones y mantener tus herramientas en funcionamiento. Las condiciones del acompañamiento posterior se establecen según las necesidades y características de cada proyecto.',
    },
  ],
  en: [
    {
      id: 'faq-1',
      question: 'How much does a digital solution cost?',
      answer:
        'The cost depends on your business needs, required features, and project scope. First we listen to what you need, and then we prepare a clear proposal with services, pricing, and terms so you can decide with full clarity before starting.',
    },
    {
      id: 'faq-2',
      question: 'How long does a project take?',
      answer:
        'Every project has different requirements. Timelines depend on complexity, features, and the materials needed to build it. Before starting, we define an estimated timeline and clear milestones together.',
    },
    {
      id: 'faq-3',
      question: 'How do we start a project with witt?',
      answer:
        'Everything starts with a conversation. You tell us what you need, we learn about your business, and we explore practical solutions together. Next we align on scope, schedule, and pricing—once approved, we get to work.',
    },
    {
      id: 'faq-4',
      question: 'Do I need technical knowledge to work with witt?',
      answer:
        'Not at all. You only need to share how your business operates and what you want to improve. We handle the technology side, explain your options clearly, and teach your team how to use every tool we set up.',
    },
    {
      id: 'faq-5',
      question: 'Can you improve a website or system I already have?',
      answer:
        'Yes. We can review the tools you currently use and spot opportunities to improve their design, performance, or ease of use. Depending on their condition, we will recommend upgrading them, connecting them with other tools, or building a fresh solution.',
    },
    {
      id: 'faq-6',
      question: 'Will I be able to manage my own tools without depending on witt?',
      answer:
        'That is one of our core goals. We build solutions to be easy to use and teach you how to handle everyday updates—such as editing information, managing products, or handling bookings. Whenever deeper technical changes are needed, you can rely on our support service.',
    },
    {
      id: 'faq-7',
      question: 'Are there monthly costs after launch?',
      answer:
        'It depends on the solution you choose. Some projects involve ongoing services such as web hosting, domain renewals, third-party licenses, maintenance, or subscriptions. Any applicable recurring costs are detailed transparently in the commercial proposal before we begin.',
    },
    {
      id: 'faq-8',
      question: 'What happens if I need help after delivery?',
      answer:
        'We offer ongoing support and maintenance services to help you resolve issues, apply updates, and keep your tools working smoothly. Post-launch care terms are tailored to the needs and scope of each project.',
    },
  ],
};

export const MANIFESTO_TOKENS_BY_LANG: Record<Lang, ManifestoPhrase[]> = {
  es: [
    {
      text: 'En witt creemos que la tecnología debe facilitar las cosas, no complicarlas.',
      badgeAfter: { label: 'Whatever It Takes', tone: 'acid', rotate: -3.5 },
    },
    {
      text: 'Escuchamos, entendemos y construimos soluciones que responden a las necesidades de cada negocio.',
      badgeAfter: { label: 'Tecnología con Propósito', tone: 'graphite', rotate: 3 },
    },
    {
      text: 'No solo creamos herramientas: te acompañamos y te enseñamos a utilizarlas, porque tu crecimiento también es nuestro propósito.',
    },
  ],
  en: [
    {
      text: 'At witt, we believe technology should make things easier, not more complicated.',
      badgeAfter: { label: 'Whatever It Takes', tone: 'acid', rotate: -3.5 },
    },
    {
      text: 'We listen, understand, and build solutions that respond to each business’s real needs.',
      badgeAfter: { label: 'Technology with Purpose', tone: 'graphite', rotate: 3 },
    },
    {
      text: 'We don’t just create tools: we guide you and teach you how to use them, because your growth is also our purpose.',
    },
  ],
};

// Archived showcase catalog structure — kept modular and ready for verified real client case studies.
export const SHOWCASE_PROJECTS_BY_LANG: Record<Lang, ShowcaseProject[]> = {
  es: [
    {
      id: 'proj-saas',
      title: 'Gestión Centralizada',
      category: 'Sistemas a Medida',
      categoryId: 'saas',
      tagline: 'Información ordenada, clientes y seguimiento en un solo lugar.',
      summary:
        'Aplicaciones web adaptadas a la operación de cada empresa con paneles claros y permisos por área.',
      primaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryTitle: 'Módulo Operativo + Reportes',
      secondaryMetrics: ['Gestión de clientes', 'Reportes claros', 'Accesible desde navegador'],
      serviceId: 'saas',
      monogram: 'S1',
      accentStyle: 'acid',
    },
    {
      id: 'proj-web-catalog',
      title: 'Carta QR & Catálogo Vivo',
      category: 'Desarrollo Web & Catálogos',
      categoryId: 'web',
      tagline: 'Menús y catálogos actualizables conectados directo a WhatsApp.',
      summary:
        'Diseñado para gastronomía y comercios: carga rápida desde el celular, categorías claras y pedidos por WhatsApp.',
      primaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryTitle: 'Atención Directa',
      secondaryMetrics: ['Catálogo QR móvil', 'Contacto por WhatsApp', 'Actualización simple'],
      serviceId: 'catalogs-menus',
      monogram: 'W2',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-automation',
      title: 'Agenda & Procesos Conectados',
      category: 'Automatización & Reservas',
      categoryId: 'automation',
      tagline: 'Citas ordenadas, confirmaciones automáticas y alertas al equipo.',
      summary:
        'Pensado para clínicas, hotelería, turismo y centros deportivos que reemplazan agendas manuales por disponibilidad clara.',
      primaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryTitle: 'Agenda + Recordatorios',
      secondaryMetrics: ['Horarios en línea', 'Recordatorios', 'Notificaciones'],
      serviceId: 'booking-scheduling',
      monogram: 'A3',
      accentStyle: 'acid',
    },
    {
      id: 'proj-brand',
      title: 'Identidad Visual Clara',
      category: 'Diseño e Identidad de Marca',
      categoryId: 'brand-growth',
      tagline: 'Sistemas visuales coherentes para transmitir confianza.',
      summary:
        'Creamos y renovamos logotipos, paletas y materiales comerciales para mantener una imagen profesional.',
      primaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryImage: wittAsset('images/witt/editorial/brand-tote.webp'),
      secondaryTitle: 'Identidad Aplicada',
      secondaryMetrics: ['Logotipos', 'Manual visual', 'Material Comercial'],
      serviceId: 'brand-growth',
      monogram: 'M4',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-seo-metrics',
      title: 'Visibilidad Google & Analítica',
      category: 'Visibilidad & Medición',
      categoryId: 'brand-growth',
      tagline: 'Prepara tu presencia en Google y entiende cómo interactúan tus clientes.',
      summary:
        'Optimización de contenido para buscadores y reportes claros sobre visitas e interacciones clave.',
      primaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryTitle: 'Buscadores + Reportes',
      secondaryMetrics: ['Visibilidad Google', 'Reportes de visitas', 'Publicidad digital'],
      serviceId: 'brand-growth',
      monogram: 'G5',
      accentStyle: 'acid',
    },
    {
      id: 'proj-training',
      title: 'Capacitación & Soporte',
      category: 'Capacitación & Mantenimiento',
      categoryId: 'web',
      tagline: 'Tu equipo aprende a gestionar sus propias herramientas con respaldo técnico.',
      summary:
        'Sesiones prácticas, guías claras y mantenimiento preventivo para que todo siga funcionando bien.',
      primaryImage: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryTitle: 'Formación + Soporte',
      secondaryMetrics: ['Sesiones en vivo', 'Guías prácticas', 'Soporte técnico'],
      serviceId: 'training',
      monogram: 'C6',
      accentStyle: 'graphite',
    },
  ],
  en: [
    {
      id: 'proj-saas',
      title: 'Centralized Management',
      category: 'Custom Systems',
      categoryId: 'saas',
      tagline: 'Organized client records and operations in a single place.',
      summary:
        'Web applications tailored to how your business operates, with clean dashboards and structured workflows.',
      primaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryTitle: 'Operations + Clear Reports',
      secondaryMetrics: ['Client management', 'Readable reports', 'Browser access'],
      serviceId: 'saas',
      monogram: 'S1',
      accentStyle: 'acid',
    },
    {
      id: 'proj-web-catalog',
      title: 'QR Menu & Live Catalog',
      category: 'Web & Digital Catalogs',
      categoryId: 'web',
      tagline: 'Editable menus and catalogs connected straight to WhatsApp.',
      summary:
        'Built for restaurants and local shops: fast mobile browsing, clear categories, and simple updates.',
      primaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryTitle: 'Direct Customer Contact',
      secondaryMetrics: ['Mobile QR Catalog', 'WhatsApp Contact', 'Simple Updates'],
      serviceId: 'catalogs-menus',
      monogram: 'W2',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-automation',
      title: 'Connected Bookings & Workflows',
      category: 'Automation & Scheduling',
      categoryId: 'automation',
      tagline: 'Structured appointments, auto-confirmations, and instant alerts.',
      summary:
        'Designed for clinics, hotels, tours, and gyms replacing scattered schedules with organized online booking.',
      primaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-saas-growth.png'),
      secondaryTitle: 'Calendar + Reminders',
      secondaryMetrics: ['Online slots', 'Auto reminders', 'Team notifications'],
      serviceId: 'booking-scheduling',
      monogram: 'A3',
      accentStyle: 'acid',
    },
    {
      id: 'proj-brand',
      title: 'Clear Visual Identity',
      category: 'Brand Design & Identity',
      categoryId: 'brand-growth',
      tagline: 'Cohesive visual systems that project professionalism and trust.',
      summary:
        'We design or refresh logos, visual guidelines, and brand materials for every digital touchpoint.',
      primaryImage: wittAsset('images/witt/editorial/brand-folder.webp'),
      secondaryImage: wittAsset('images/witt/editorial/brand-tote.webp'),
      secondaryTitle: 'Applied Identity',
      secondaryMetrics: ['Logos', 'Visual guide', 'Brand materials'],
      serviceId: 'brand-growth',
      monogram: 'M4',
      accentStyle: 'graphite',
    },
    {
      id: 'proj-seo-metrics',
      title: 'Google Visibility & Analytics',
      category: 'Visibility & Analytics',
      categoryId: 'brand-growth',
      tagline: 'Help customers find you on Google and understand how visitors engage.',
      summary:
        'Search optimization paired with clear visit and interaction reports to guide better decisions.',
      primaryImage: wittAsset('images/witt/editorial/brand-proposal.webp'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-web-catalogs.png'),
      secondaryTitle: 'Search + Reports',
      secondaryMetrics: ['Google visibility', 'Visit reports', 'Digital advertising'],
      serviceId: 'brand-growth',
      monogram: 'G5',
      accentStyle: 'acid',
    },
    {
      id: 'proj-training',
      title: 'Training & Support',
      category: 'Training & Maintenance',
      categoryId: 'web',
      tagline: 'Your team learns to run its own tools backed by responsive care.',
      summary:
        'Hands-on walkthroughs, practical guides, and ongoing maintenance to keep everything working smoothly.',
      primaryImage: wittAsset('images/witt/editorial/editorial-training-autonomy.png'),
      secondaryImage: wittAsset('images/witt/editorial/editorial-bookings-automation.png'),
      secondaryTitle: 'Training + Care',
      secondaryMetrics: ['Live walkthroughs', 'Practical guides', 'Technical support'],
      serviceId: 'training',
      monogram: 'C6',
      accentStyle: 'graphite',
    },
  ],
};

const RAW_SERVICE_JOURNEY_BY_LANG: Record<Lang, ServicePillarItem[]> = {
  es: [
    {
      id: 'srv-web',
      index: '01',
      subtitle: 'UNA PRESENCIA DIGITAL PROFESIONAL',
      title: 'Desarrollo y gestión web',
      description:
        'Diseñamos sitios web, catálogos y menús digitales que presentan tu negocio de forma profesional, facilitan el contacto con tus clientes y funcionan en cualquier dispositivo.',
      deliverable: 'Sitios web · Catálogos · Menús QR',
      serviceId: 'web-dev',
      iconName: 'web',
    },
    {
      id: 'srv-saas',
      index: '02',
      subtitle: 'HERRAMIENTAS ADAPTADAS A TU NEGOCIO',
      title: 'Sistemas y aplicaciones a medida',
      description:
        'Creamos sistemas y aplicaciones web para organizar tu negocio, gestionar clientes, reservas y citas, o centralizar información en una sola plataforma.',
      deliverable: 'Sistemas de gestión · Reservas · Aplicaciones',
      serviceId: 'saas',
      iconName: 'saas',
    },
    {
      id: 'srv-auto',
      index: '03',
      subtitle: 'PROCESOS SIN TRABAJO REPETITIVO',
      title: 'Automatización de procesos',
      description:
        'Conectamos tus herramientas y automatizamos tareas operativas para ahorrar tiempo, evitar errores manuales y agilizar la atención en tu negocio.',
      deliverable: 'Procesos conectados · Notificaciones · Integraciones',
      serviceId: 'automation',
      iconName: 'automation',
    },
    {
      id: 'srv-brand',
      index: '04',
      subtitle: 'UNA MARCA QUE TE REPRESENTE',
      title: 'Diseño e identidad de marca',
      description:
        'Creamos y renovamos identidades visuales para que tu negocio comunique quién es, transmita confianza y mantenga una imagen profesional en todos sus canales.',
      deliverable: 'Logotipos · Identidad visual · Materiales de marca',
      serviceId: 'brand-growth',
      iconName: 'brand',
    },
    {
      id: 'srv-seo',
      index: '05',
      subtitle: 'FACILITA QUE TE ENCUENTREN',
      title: 'Visibilidad en Google',
      description:
        'Preparamos y optimizamos tu sitio web para facilitar que Google y los buscadores actuales encuentren y comprendan tu contenido, mejorando las condiciones para que potenciales clientes descubran tu negocio.',
      deliverable: 'SEO técnico · Indexación · Seguimiento',
      serviceId: 'brand-growth',
      iconName: 'seo',
    },
    {
      id: 'srv-ads',
      index: '06',
      subtitle: 'LLEGA A MÁS PERSONAS',
      title: 'Publicidad digital',
      description:
        'Planificamos y gestionamos campañas publicitarias en Google, Facebook e Instagram para conectar tu negocio con potenciales clientes, promocionar tus servicios y generar oportunidades comerciales.',
      deliverable: 'Google Ads · Meta Ads · Seguimiento',
      serviceId: 'brand-growth',
      iconName: 'ads',
    },
    {
      id: 'srv-metrics',
      index: '07',
      subtitle: 'DECIDE CON INFORMACIÓN',
      title: 'Analítica y medición digital',
      description:
        'Te ayudamos a conocer cómo interactúan las personas con tus herramientas digitales, cuántas visitas recibes y qué acciones realizan, para que puedas identificar oportunidades de mejora.',
      deliverable: 'Visitas · Interacciones · Reportes',
      serviceId: 'brand-growth',
      iconName: 'metrics',
    },
    {
      id: 'srv-training',
      index: '08',
      subtitle: 'APRENDE, GESTIONA Y AVANZA',
      title: 'Capacitación y soporte',
      description:
        'Te enseñamos a utilizar y gestionar tus herramientas digitales con confianza. Acompañamos a tu equipo con formación práctica, guías y asistencia técnica para que puedas aprovechar cada solución.',
      deliverable: 'Capacitación · Guías · Soporte técnico',
      serviceId: 'training',
      iconName: 'training',
    },
  ],
  en: [
    {
      id: 'srv-web',
      index: '01',
      subtitle: 'A PROFESSIONAL DIGITAL PRESENCE',
      title: 'Web development & management',
      description:
        'We design websites, product catalogs, and digital QR menus that present your business professionally, make it easy for customers to reach you, and work smoothly on every device.',
      deliverable: 'Websites · Catalogs · QR Menus',
      serviceId: 'web-dev',
      iconName: 'web',
    },
    {
      id: 'srv-saas',
      index: '02',
      subtitle: 'TOOLS TAILORED TO YOUR BUSINESS',
      title: 'Custom systems & applications',
      description:
        'We build web systems and applications to organize your business, manage clients, handle bookings and appointments, or centralize key information in one platform.',
      deliverable: 'Management systems · Bookings · Applications',
      serviceId: 'saas',
      iconName: 'saas',
    },
    {
      id: 'srv-auto',
      index: '03',
      subtitle: 'WORKFLOWS WITHOUT REPETITIVE TASKS',
      title: 'Process automation',
      description:
        'We connect your tools and automate everyday operational tasks to save time, avoid manual errors, and speed up customer service across your business.',
      deliverable: 'Connected workflows · Notifications · Integrations',
      serviceId: 'automation',
      iconName: 'automation',
    },
    {
      id: 'srv-brand',
      index: '04',
      subtitle: 'A BRAND THAT REPRESENTS YOU',
      title: 'Brand design & visual identity',
      description:
        'We create and refresh visual identities so your business communicates who it is, conveys trust, and keeps a consistent professional look across every channel.',
      deliverable: 'Logos · Visual identity · Brand materials',
      serviceId: 'brand-growth',
      iconName: 'brand',
    },
    {
      id: 'srv-seo',
      index: '05',
      subtitle: 'MAKE IT EASY TO BE FOUND',
      title: 'Google visibility',
      description:
        'We prepare and optimize your website so Google and modern search engines can easily find and understand your content, creating stronger conditions for potential clients to discover your business.',
      deliverable: 'Search optimization · Indexing · Monitoring',
      serviceId: 'brand-growth',
      iconName: 'seo',
    },
    {
      id: 'srv-ads',
      index: '06',
      subtitle: 'REACH MORE PEOPLE',
      title: 'Digital advertising',
      description:
        'We plan and manage advertising campaigns across Google, Facebook, and Instagram to connect your business with prospective customers, promote your services, and generate commercial inquiries.',
      deliverable: 'Google Ads · Meta Ads · Campaign tracking',
      serviceId: 'brand-growth',
      iconName: 'ads',
    },
    {
      id: 'srv-metrics',
      index: '07',
      subtitle: 'DECIDE WITH CLEAR INFORMATION',
      title: 'Digital analytics & measurement',
      description:
        'We help you understand how visitors interact with your digital tools, how much traffic you receive, and which actions they take so you can spot opportunities to improve.',
      deliverable: 'Visits · Interactions · Clear reports',
      serviceId: 'brand-growth',
      iconName: 'metrics',
    },
    {
      id: 'srv-training',
      index: '08',
      subtitle: 'LEARN, MANAGE & MOVE FORWARD',
      title: 'Training & ongoing support',
      description:
        'We teach you to use and manage your digital tools with confidence. We guide your team with practical training, clear guides, and technical support so you get full value from every solution.',
      deliverable: 'Training · Guides · Technical support',
      serviceId: 'training',
      iconName: 'training',
    },
  ],
};

function buildActiveServices(items: ServicePillarItem[]): ServicePillarItem[] {
  const filtered = ENABLE_BRAND_SERVICE ? items : items.filter((item) => item.id !== 'srv-brand');
  return filtered.map((item, idx) => ({
    ...item,
    index: String(idx + 1).padStart(2, '0'),
  }));
}

export const SERVICE_JOURNEY_BY_LANG: Record<Lang, ServicePillarItem[]> = {
  es: buildActiveServices(RAW_SERVICE_JOURNEY_BY_LANG.es),
  en: buildActiveServices(RAW_SERVICE_JOURNEY_BY_LANG.en),
};

export const USE_CASES_BY_LANG: Record<Lang, UseCaseCardItem[]> = {
  es: [
    {
      id: 'uc-gastronomia',
      sector: 'GASTRONOMÍA · RESTAURANTES Y CAFETERÍAS',
      headline: 'Tu menú siempre actualizado, sin volver a imprimirlo.',
      description:
        'Ofrece a tus clientes un menú digital accesible mediante QR, actualiza platos y precios cuando lo necesites y facilita los pedidos o consultas por WhatsApp.',
      improvementLabel: '¿Qué puedes mejorar?',
      improvementText:
        'La presentación de tus productos, la atención al cliente y la actualización de tu menú.',
      tools: ['Menú QR', 'Pedidos', 'WhatsApp'],
    },
    {
      id: 'uc-salud',
      sector: 'SALUD · CLÍNICAS Y CONSULTORIOS',
      headline: 'Organiza tus citas y dedica más tiempo a tus pacientes.',
      description:
        'Facilita la reserva de consultas, organiza los horarios de atención y envía recordatorios automáticos para reducir las tareas repetitivas de recepción.',
      improvementLabel: '¿Qué puedes mejorar?',
      improvementText:
        'La organización de citas, la comunicación con los pacientes y la gestión de horarios.',
      tools: ['Agenda digital', 'Reservas', 'Recordatorios'],
    },
    {
      id: 'uc-empresas',
      sector: 'EMPRESAS · GESTIÓN Y ORGANIZACIÓN',
      headline: 'Toda la información de tu negocio, en un solo lugar.',
      description:
        'Deja atrás las planillas dispersas y las tareas duplicadas. Desarrollamos sistemas que permiten organizar información, gestionar clientes y coordinar el trabajo de tu equipo.',
      improvementLabel: '¿Qué puedes mejorar?',
      improvementText:
        'El acceso a la información, la coordinación interna y el seguimiento de tus procesos.',
      tools: ['Sistemas de gestión', 'CRM', 'Automatización'],
    },
    {
      id: 'uc-hoteleria',
      sector: 'HOTELERÍA Y TURISMO',
      headline: 'Que tus próximos huéspedes puedan encontrarte y reservar fácilmente.',
      description:
        'Presenta tus habitaciones, paquetes y experiencias en un sitio web profesional. Facilita las consultas, las solicitudes de reserva y el contacto directo con tus clientes.',
      improvementLabel: '¿Qué puedes mejorar?',
      improvementText:
        'La visibilidad de tu negocio, la presentación de tus servicios y la gestión de solicitudes.',
      tools: ['Sitio web', 'Reservas', 'Visibilidad en Google'],
    },
    {
      id: 'uc-comercio',
      sector: 'COMERCIO · TIENDAS Y EMPRENDIMIENTOS',
      headline: 'Muestra tus productos sin responder siempre las mismas preguntas.',
      description:
        'Crea un catálogo digital donde tus clientes puedan consultar productos, precios y detalles antes de contactarte. Aprende a actualizarlo por tu cuenta conforme crece tu negocio.',
      improvementLabel: '¿Qué puedes mejorar?',
      improvementText:
        'La presentación de productos, la atención comercial y la gestión de tu catálogo.',
      tools: ['Catálogo digital', 'WhatsApp', 'Capacitación'],
    },
    {
      id: 'uc-educacion',
      sector: 'EDUCACIÓN · INSTITUCIONES Y ACADEMIAS',
      headline: 'Menos trámites, más tiempo para enseñar.',
      description:
        'Centraliza la información de tus cursos, facilita las inscripciones y organiza la comunicación con estudiantes mediante herramientas digitales adaptadas a tu institución.',
      improvementLabel: '¿Qué puedes mejorar?',
      improvementText:
        'Las inscripciones, la comunicación institucional y la gestión de información.',
      tools: ['Sitio institucional', 'Inscripciones', 'Notificaciones'],
    },
    {
      id: 'uc-deporte',
      sector: 'DEPORTE · GIMNASIOS Y CENTROS DE ENTRENAMIENTO',
      headline: 'Organiza tus membresías mientras tus clientes se concentran en entrenar.',
      description:
        'Gestiona miembros, horarios, reservas y renovaciones desde herramientas digitales que faciliten el trabajo de tu equipo y la atención a tus clientes.',
      improvementLabel: '¿Qué puedes mejorar?',
      improvementText:
        'El seguimiento de membresías, la organización de clases y la gestión de reservas.',
      tools: ['Membresías', 'Horarios', 'Reservas'],
    },
  ],
  en: [
    {
      id: 'uc-gastronomia',
      sector: 'GASTRONOMY · RESTAURANTS & CAFÉS',
      headline: 'Your menu always up to date, without ever reprinting it.',
      description:
        'Offer diners a mobile-friendly QR digital menu, update dishes and prices whenever needed, and make orders or inquiries easy through WhatsApp.',
      improvementLabel: 'What can you improve?',
      improvementText:
        'How your products are presented, customer attention, and keeping your menu current.',
      tools: ['QR Menu', 'Orders', 'WhatsApp'],
    },
    {
      id: 'uc-salud',
      sector: 'HEALTHCARE · CLINICS & PRACTICES',
      headline: 'Organize appointments and dedicate more time to patients.',
      description:
        'Simplify consultation scheduling, organize provider availability, and send automatic reminders to cut down repetitive front-desk tasks.',
      improvementLabel: 'What can you improve?',
      improvementText:
        'Appointment scheduling, patient communication, and daily calendar organization.',
      tools: ['Digital calendar', 'Bookings', 'Reminders'],
    },
    {
      id: 'uc-empresas',
      sector: 'COMPANIES · MANAGEMENT & ORGANIZATION',
      headline: 'All your business information organized in a single place.',
      description:
        'Leave scattered spreadsheets and duplicate data behind. We build web systems that organize company records, manage customers, and coordinate your team.',
      improvementLabel: 'What can you improve?',
      improvementText:
        'Access to key information, internal team coordination, and process follow-up.',
      tools: ['Management systems', 'CRM', 'Automation'],
    },
    {
      id: 'uc-hoteleria',
      sector: 'HOSPITALITY & TOURISM',
      headline: 'Make it easy for your next guests to find you and book directly.',
      description:
        'Showcase rooms, travel packages, and experiences on a clear, professional website—making inquiries, booking requests, and direct guest contact effortless.',
      improvementLabel: 'What can you improve?',
      improvementText:
        'Business visibility, presentation of your services, and booking request handling.',
      tools: ['Website', 'Bookings', 'Google visibility'],
    },
    {
      id: 'uc-comercio',
      sector: 'RETAIL · SHOPS & ENTREPRENEURS',
      headline: 'Showcase products without answering the same questions all day.',
      description:
        'Launch a digital catalog where shoppers browse products, prices, and details before messaging you—and learn how to update items yourself as your catalog grows.',
      improvementLabel: 'What can you improve?',
      improvementText:
        'Product presentation, commercial response time, and self-managed catalog updates.',
      tools: ['Digital catalog', 'WhatsApp', 'Training'],
    },
    {
      id: 'uc-educacion',
      sector: 'EDUCATION · SCHOOLS & ACADEMIES',
      headline: 'Less paperwork, more time focused on teaching.',
      description:
        'Centralize course information, streamline online enrollments, and organize student communications through digital tools tailored to your institution.',
      improvementLabel: 'What can you improve?',
      improvementText:
        'Student enrollments, institutional communication, and organized course records.',
      tools: ['Institutional site', 'Enrollments', 'Notifications'],
    },
    {
      id: 'uc-deporte',
      sector: 'SPORTS · GYMS & TRAINING CENTERS',
      headline: 'Keep memberships organized while members focus on training.',
      description:
        'Manage memberships, class schedules, bookings, and renewals from digital tools designed to make daily desk work and member service smoother.',
      improvementLabel: 'What can you improve?',
      improvementText:
        'Membership tracking, class scheduling, and reservation management.',
      tools: ['Memberships', 'Schedules', 'Bookings'],
    },
  ],
};
