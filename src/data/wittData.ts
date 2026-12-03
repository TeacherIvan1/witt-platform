import type {
  BehindTheWorkItem,
  CapabilityItem,
  CaseStudy,
  Founder,
  OfficeRule,
  ServicePillar,
} from '../types/witt';

const BASE = import.meta.env.BASE_URL;
const asset = (relativePath: string) => `${BASE}${relativePath.replace(/^\/+/, '')}`;

export const WITT_BRAND = {
  name: 'witt',
  fullName: 'Lo que haga falta',
  originMeaning: 'Whatever It Takes',
  hoursLabel: 'Lunes a viernes',
  hoursValue: '09:00 – 18:00',
  email: 'hola@witt.studio',
  partnersEmail: 'fundadores@witt.studio',
  location: 'Latinoamérica · Operación Global Remota',
  copyright: '© 2026 witt — Lo que haga falta',
};

export const FOUNDERS: Founder[] = [
  {
    id: 'laura',
    name: 'Laura Ledezma',
    role: 'COFUNDADORA · MARCA Y ESTRATEGIA DE CRECIMIENTO',
    specialty: 'Rediseño de marca y campañas publicitarias',
    bio: 'Dirige la dirección visual, los sistemas de identidad con carácter y las campañas pagadas diseñadas para convertir atención en ingresos reales.',
    image: asset('images/founders/laura-ledezma-studio.webp'),
    pillars: ['Rediseño de marca', 'Campañas Ads', 'Dirección creativa'],
    email: 'laura@witt.studio',
  },
  {
    id: 'majo',
    name: 'Majo Iriarte',
    role: 'COFUNDADORA · PRODUCTO Y OPERACIONES DE CLIENTES',
    specialty: 'Gestión de servicios web y medición de métricas',
    bio: 'Lidera la ejecución de punta a punta, la estabilidad de servicios web, la telemetría de eventos y la claridad de indicadores clave.',
    image: asset('images/founders/majo-iriarte-studio.webp'),
    pillars: ['Gestión web', 'Medición de métricas', 'Operación SLA'],
    email: 'majo@witt.studio',
  },
  {
    id: 'ricardo',
    name: 'Ricardo Rivero',
    role: 'COFUNDADOR · ARQUITECTURA SAAS Y AUTOMATIZACIÓN',
    specialty: 'Productos SaaS B2B y automatización de procesos',
    bio: 'Diseña y programa plataformas SaaS multiusuario, integraciones de API resistentes y automatizaciones que eliminan los cuellos de botella manuales.',
    image: asset('images/founders/ricardo-rivero-studio.webp'),
    pillars: ['Software SaaS', 'Automatización', 'Cloud y APIs'],
    email: 'ricardo@witt.studio',
  },
  {
    id: 'ivan',
    name: 'Teacher Ivan',
    role: 'COFUNDADOR · BÚSQUEDA, TELEMETRÍA Y ADQUISICIÓN',
    specialty: 'Indexación en Google e ingeniería de crecimiento',
    bio: 'Conecta SEO técnico, indexación rápida en Google, datos estructurados y analítica de atribución para que cada lanzamiento crezca de forma orgánica y medible.',
    image: asset('images/founders/ivan-studio.webp'),
    pillars: ['Indexación Google', 'Atribución y KPIs', 'Ingeniería Growth'],
    email: 'ivan@witt.studio',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'saas',
    index: '01',
    title: 'Productos de Software SaaS',
    shortLabel: 'Software SaaS',
    summary:
      'Software B2B a medida o modular diseñado para operar con múltiples clientes, alta disponibilidad y suscripciones recurrentes sin deuda oculta.',
    deliverables: [
      'Arquitectura multiusuario y cobros recurrentes',
      'Portales de clientes y paneles administrativos',
      'Código limpio en React, APIs y nube escalable',
    ],
    metric: '99.99% Uptime',
  },
  {
    id: 'web-ops',
    index: '02',
    title: 'Gestión de Servicios Web',
    shortLabel: 'Gestión web',
    summary:
      'Alojamiento administrado, despliegues continuos, mantenimiento preventivo, seguridad y optimización real de velocidad de carga.',
    deliverables: [
      'Despliegues sin caídas y CDN global',
      'Monitoreo 24/7 de errores y disponibilidad',
      'Optimización de Core Web Vitals y caché',
    ],
    metric: '< 0.8 s carga',
  },
  {
    id: 'automation',
    index: '03',
    title: 'Automatización de Flujos',
    shortLabel: 'Automatización',
    summary:
      'Conectamos tu CRM, facturación, webhooks, notificaciones y herramientas internas para eliminar tareas repetitivas y errores humanos.',
    deliverables: [
      'Integraciones entre CRM, ERP y pagos',
      'Incorporación y reportes automáticos',
      'Herramientas operativas internas con IA',
    ],
    metric: '42 h/sem ahorradas',
  },
  {
    id: 'brand-redesign',
    index: '04',
    title: 'Rediseño de Marca',
    shortLabel: 'Rediseño de marca',
    summary:
      'Identidades visuales con personalidad, sistemas tipográficos y librerías de diseño que hacen que tu software destaque al instante.',
    deliverables: [
      'Logotipo, paleta y sistema de diseño completo',
      'Dirección visual web y de producto digital',
      'Presentaciones comerciales y piezas de lanzamiento',
    ],
    metric: '+2.6× Conversión',
  },
  {
    id: 'google-indexing',
    index: '05',
    title: 'Indexación en Google',
    shortLabel: 'Indexación Google',
    summary:
      'SEO técnico, arquitectura rastreable, sitemaps dinámicos y datos estructurados JSON-LD para que Google indexe y posicione tus páginas clave.',
    deliverables: [
      'Auditoría técnica de rastreo e indexación',
      'Marcado Schema y datos estructurados',
      'Seguimiento y corrección en Search Console',
    ],
    metric: '+310% Orgánico',
  },
  {
    id: 'metrics-tracking',
    index: '06',
    title: 'Medición de Métricas',
    shortLabel: 'Medición de métricas',
    summary:
      'Rastreo limpio de eventos del lado del servidor, analítica de embudos y tableros ejecutivos de KPIs en los que todo el equipo puede confiar.',
    deliverables: [
      'Seguimiento de conversiones del lado servidor',
      'Tableros en tiempo real de negocio y embudo',
      'Modelos de atribución, retención y CAC',
    ],
    metric: '99.2% Precisión',
  },
  {
    id: 'ad-campaigns',
    index: '07',
    title: 'Gestión de Campañas Publicitarias',
    shortLabel: 'Campañas publicitarias',
    summary:
      'Adquisición pagada en Google y Meta Ads respaldada por pruebas semanales de creatividades, páginas de aterrizaje rápidas y retorno medible.',
    deliverables: [
      'Campañas en Google Search, PMax y Meta Ads',
      'Iteración constante de anuncios y copys',
      'Optimización semanal enfocada en ROI y ventas',
    ],
    metric: '5.4× ROAS prom.',
  },
];

export const OFFICE_RULES: OfficeRule[] = [
  {
    number: '01',
    title: 'EL BRIEF NO ESTÁ ESCRITO EN PIEDRA',
    description:
      'Un brief es un punto de partida, no una lista de mandamientos. Si detectamos una arquitectura SaaS más sólida, una automatización más limpia o un camino más corto al retorno, lo vamos a plantear de frente: hacer lo que haga falta empieza por pensar con honestidad.',
    wittPrinciple: 'Cuestionar antes de picar código',
  },
  {
    number: '02',
    title: 'LAS BUENAS IDEAS NECESITAN ESPACIO',
    description:
      'Avanzar rápido no significa entregar caos. Eliminamos reuniones innecesarias y capas de intermediarios para que los cuatro fundadores tengamos espacio real para diseñar, programar y afinar los detalles que multiplican resultados.',
    wittPrinciple: 'Trabajo profundo sin burocracia',
  },
  {
    number: '03',
    title: 'QUE SE VEA BIEN NO ES ESTRATEGIA',
    description:
      'Amamos el diseño con carácter, pero verse impecable es solo la mitad del trabajo. La otra mitad es que Google te indexe, las métricas midan bien, el servidor responda al instante y tus campañas conviertan.',
    wittPrinciple: 'Diseño conectado a negocio',
  },
  {
    number: '04',
    title: 'SI PUEDE SER SIMPLE, SIMPLIFICA',
    description:
      'Complicar por complicar frena equipos y rompe sistemas en producción. Ya sea un flujo SaaS, una integración automatizada o un embudo publicitario: si puede hacer más con menos fricción, lo simplificamos.',
    wittPrinciple: 'La claridad escala mejor',
  },
];

export const CAPABILITIES_CLOUD: CapabilityItem[] = [
  {
    id: 'cap-saas',
    label: 'Productos SaaS B2B',
    pillarId: 'saas',
    detail: 'Software multiusuario modular listo para crecer en clientes e ingresos recurrentes.',
  },
  {
    id: 'cap-portals',
    label: 'Portales de clientes',
    pillarId: 'saas',
    detail: 'Paneles autogestionables, facturación integrada y control de roles claro.',
  },
  {
    id: 'cap-webops',
    label: 'Gestión de servicios web',
    pillarId: 'web-ops',
    detail: 'Hosting administrado, SSL, CDN, despliegues continuos y monitoreo 99.99%.',
  },
  {
    id: 'cap-perf',
    label: 'Rendimiento y disponibilidad',
    pillarId: 'web-ops',
    detail: 'Carga menor a un segundo, caché inteligente y alertas inmediatas ante fallos.',
  },
  {
    id: 'cap-auto',
    label: 'Automatización de procesos',
    pillarId: 'automation',
    detail: 'Conexión real entre CRM, pagos, webhooks y equipos para ahorrar decenas de horas.',
  },
  {
    id: 'cap-api',
    label: 'Integraciones con APIs',
    pillarId: 'automation',
    detail: 'Puentes de datos estables y en tiempo real entre tus herramientas críticas.',
  },
  {
    id: 'cap-brand',
    label: 'Rediseño de marca',
    pillarId: 'brand-redesign',
    detail: 'Renovación visual completa: logotipo, tipografía, paleta y personalidad verbal.',
  },
  {
    id: 'cap-ds',
    label: 'Sistemas de diseño',
    pillarId: 'brand-redesign',
    detail: 'Librerías reutilizables de Figma a código listas para acelerar cada lanzamiento.',
  },
  {
    id: 'cap-indexing',
    label: 'Indexación en Google',
    pillarId: 'google-indexing',
    detail: 'Arquitectura rastreable, sitemaps XML, etiquetas canónicas y recuperación orgánica.',
  },
  {
    id: 'cap-seo',
    label: 'SEO técnico y Schema',
    pillarId: 'google-indexing',
    detail: 'Datos estructurados JSON-LD, Core Web Vitals y visibilidad en búsquedas de alta intención.',
  },
  {
    id: 'cap-metrics',
    label: 'Medición de métricas',
    pillarId: 'metrics-tracking',
    detail: 'Seguimiento de eventos del lado servidor, GA4, PostHog y embudos auditables.',
  },
  {
    id: 'cap-kpi',
    label: 'Tableros de KPIs',
    pillarId: 'metrics-tracking',
    detail: 'Paneles claros que unen uso del producto, ventas reales e inversión publicitaria.',
  },
  {
    id: 'cap-ads',
    label: 'Campañas publicitarias',
    pillarId: 'ad-campaigns',
    detail: 'Gestión integral de Google Ads y Meta Ads orientada a clientes calificados y ROI.',
  },
  {
    id: 'cap-creative',
    label: 'Pruebas creativas y CRO',
    pillarId: 'ad-campaigns',
    detail: 'Variantes semanales de anuncios y páginas optimizadas para maximizar conversión.',
  },
  {
    id: 'cap-landing',
    label: 'Páginas de alta conversión',
    pillarId: 'brand-redesign',
    detail: 'Sitios de lanzamiento rápidos, claros y preparados para tráfico pagado y orgánico.',
  },
  {
    id: 'cap-tooling',
    label: 'Herramientas operativas',
    pillarId: 'automation',
    detail: 'Consolas internas a medida que reemplazan hojas de cálculo frágiles.',
  },
];

export const BEHIND_THE_WORK: BehindTheWorkItem[] = [
  {
    id: 'btw-1',
    title: 'Núcleo SaaS multiusuario',
    category: 'PRODUCTO SAAS',
    caption: 'Facturación en vivo, aislamiento por cliente y telemetría de 38 ms.',
    image: asset('images/witt/behind-01.png'),
  },
  {
    id: 'btw-2',
    title: 'Cuaderno de rediseño',
    category: 'REDISEÑO DE MARCA',
    caption: 'Sistemas visuales, retículas tipográficas y guías listas para escalar.',
    image: asset('images/witt/behind-02.png'),
  },
  {
    id: 'btw-3',
    title: 'Orquestación sin tareas manuales',
    category: 'AUTOMATIZACIÓN',
    caption: 'Flujos de webhooks, CRM y cobros que ahorran 42 horas cada semana.',
    image: asset('images/witt/behind-03.png'),
  },
  {
    id: 'btw-4',
    title: 'Recuperación de indexación',
    category: 'INDEXACIÓN GOOGLE',
    caption: 'Datos estructurados, 99/100 en Core Web Vitals y +310% clics orgánicos.',
    image: asset('images/witt/behind-04.png'),
  },
  {
    id: 'btw-5',
    title: 'Laboratorio de métricas y Ads',
    category: 'MÉTRICAS Y CAMPAÑAS',
    caption: '99.2% de precisión en eventos impulsando 5.4× de ROAS verificado.',
    image: asset('images/witt/behind-05.png'),
  },
  {
    id: 'btw-6',
    title: 'Manifiesto de estudio witt',
    category: 'CULTURA SIN EXCUSAS',
    caption: 'Cuatro fundadores, ingenio aplicado y responsabilidad real en producción.',
    image: asset('images/witt/behind-06.png'),
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-kinetix',
    client: 'Kinetix Ops Cloud',
    title: 'Lanzamiento de SaaS B2B modular y gestión web administrada',
    category: 'Software SaaS · Gestión de servicios web',
    pillarIds: ['saas', 'web-ops', 'automation'],
    metric: '99.99%',
    metricLabel: 'Disponibilidad verificada',
    summary:
      'Convertimos una operación fragmentada en hojas de cálculo en una plataforma SaaS multiusuario con alta automática de clientes y despliegues sin cortes en 9 semanas.',
    challenge:
      'Las herramientas anteriores perdían webhooks en horas pico y exigían más de 30 horas manuales por cada cliente nuevo.',
    execution:
      'Construimos un núcleo estable en React + APIs, automatizamos CRM y facturación y montamos infraestructura administrada con alertas en tiempo real.',
    image: asset('images/witt/behind-01.png'),
    year: '2026',
  },
  {
    id: 'case-norte',
    client: 'Grupo Comercial Norte',
    title: 'Rediseño integral de marca, indexación en Google y despegue orgánico',
    category: 'Rediseño de marca · Indexación en Google',
    pillarIds: ['brand-redesign', 'google-indexing'],
    metric: '+310%',
    metricLabel: 'Clics orgánicos indexados',
    summary:
      'Renovamos toda la identidad visual y la experiencia web mientras destrabábamos fallos críticos de rastreo e indexación en más de 4,800 URLs.',
    challenge:
      'Más del 60% de las páginas clave quedaban fuera de Google por etiquetas canónicas rotas, carga lenta e identidad desactualizada.',
    execution:
      'Entregamos un sistema visual audaz, páginas de carga menor a 1 segundo, sitemaps dinámicos y esquema JSON-LD completo con impacto medible en 90 días.',
    image: asset('images/witt/behind-04.png'),
    year: '2026',
  },
  {
    id: 'case-pulso',
    client: 'Pulso Health Tech',
    title: 'Medición del lado servidor y motor de adquisición con 5.4× ROAS',
    category: 'Medición de métricas · Campañas publicitarias',
    pillarIds: ['metrics-tracking', 'ad-campaigns', 'automation'],
    metric: '5.4×',
    metricLabel: 'ROAS verificado de embudo',
    summary:
      'Reemplazamos la inversión a ciegas por atribución precisa del lado servidor, tableros ejecutivos de KPIs e iteración creativa constante en Google y Meta Ads.',
    challenge:
      'La pérdida de señal rompió el registro de conversiones, elevando el costo de adquisición en un 44% sin claridad sobre qué anuncios generaban clientes.',
    execution:
      'Implementamos telemetría server-side (99.2% de coincidencia), retroalimentación automática desde el CRM y escalamiento creativo reduciendo el CAC en 38%.',
    image: asset('images/witt/behind-05.png'),
    year: '2025',
  },
  {
    id: 'case-solis',
    client: 'Solis Logística SaaS',
    title: 'Automatización operativa y rediseño visual de producto',
    category: 'Automatización · Rediseño de marca',
    pillarIds: ['automation', 'brand-redesign', 'saas'],
    metric: '42 h/sem',
    metricLabel: 'Trabajo manual eliminado',
    summary:
      'Unificamos despachos, facturación y avisos a clientes en un orquestador automático acompañado de un rediseño visual pensado para vender a cuentas medianas y grandes.',
    challenge:
      'El equipo copiaba actualizaciones entre cuatro sistemas distintos mientras la imagen comercial lucía genérica frente a competidores.',
    execution:
      'Desplegamos flujos automáticos con alertas instantáneas y un sistema de marca táctil de alto contraste listo para web y presentaciones.',
    image: asset('images/witt/behind-03.png'),
    year: '2025',
  },
];
