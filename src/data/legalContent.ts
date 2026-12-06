import type { LegalPageId } from '../types/wittBrand';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  hasCookieSettingsAction?: boolean;
  hasCookieTable?: boolean;
}

export interface CookieCategoryRow {
  category: string;
  purpose: string;
  examples: string;
  retention: string;
}

export interface LegalDocumentData {
  id: LegalPageId;
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const COOKIE_CATEGORY_TABLE: CookieCategoryRow[] = [
  {
    category: 'Técnicas o esenciales',
    purpose:
      'Permiten el funcionamiento básico de la plataforma, la navegación entre secciones, la selección de idioma y el almacenamiento de tus preferencias de consentimiento.',
    examples: 'witt_cookie_consent_v1 (localStorage), estado de sesión',
    retention: 'Persistente hasta 12 meses o borrado manual',
  },
  {
    category: 'Analítica y medición',
    purpose:
      'Recopilan métricas agregadas y estadísticas sobre páginas visitadas, duración de sesiones, origen de visitas y desempeño técnico para mejorar el contenido.',
    examples: 'Google Analytics 4 (_ga, _ga_*) — solo activadas con tu consentimiento',
    retention: 'Entre 14 y 24 meses según configuración del proveedor',
  },
  {
    category: 'Publicidad, marketing y píxeles',
    purpose:
      'Miden la eficacia de campañas promocionales, conversiones por contacto o referencia y permiten mostrar anuncios relevantes en plataformas de terceros.',
    examples: 'Google Ads, Meta Pixel (_fbp) — solo activadas con tu consentimiento',
    retention: 'Entre 90 días y 180 días según plataforma publicitaria',
  },
];

export const LEGAL_DOCUMENTS: Record<LegalPageId, LegalDocumentData> = {
  privacy: {
    id: 'privacy',
    slug: '/politica-de-privacidad',
    kicker: 'CUMPLIMIENTO LEGAL · DATOS PERSONALES',
    title: 'Política de Privacidad',
    subtitle:
      'Información clara sobre qué datos recopilamos, cómo protegemos tu información, cuándo la compartimos con proveedores aliados bajo tu consentimiento y cómo ejercer tus derechos ARCO en Bolivia y Latinoamérica.',
    lastUpdated: '[FECHA DE ÚLTIMA ACTUALIZACIÓN]',
    sections: [
      {
        id: 'responsable',
        heading: '1. Responsable del Tratamiento e Identificación',
        paragraphs: [
          'El presente sitio web [NOMBRE DEL DOMINIO] es operado por [NOMBRE DE LA EMPRESA O TITULAR], con identificación tributaria [NIT O IDENTIFICACIÓN FISCAL] y domicilio en [DIRECCIÓN FÍSICA], [CIUDAD, PAÍS].',
          'Para cualquier consulta relacionada con el tratamiento de tus datos personales, puedes comunicarte directamente al correo electrónico [CORREO DE CONTACTO] o al teléfono [TELÉFONO DE CONTACTO].',
        ],
      },
      {
        id: 'datos-recopilados',
        heading: '2. Datos Personales Recopilados a través de Formularios',
        paragraphs: [
          'Recopilamos únicamente los datos personales que proporcionas de forma voluntaria mediante nuestros formularios de contacto, captura de solicitudes (leads), diagnóstico o canales directos de comunicación:',
        ],
        bullets: [
          'Datos de identificación y contacto: nombre y apellido, correo electrónico y número de teléfono o WhatsApp.',
          'Datos comerciales o profesionales: nombre de tu empresa, organización o emprendimiento, rubro y descripción de la solución requerida.',
          'Registros técnicos mínimos: información técnica de envío y registro del consentimiento expreso (fecha y aceptación de esta política) para acreditar la autorización otorgada.',
        ],
      },
      {
        id: 'finalidad',
        heading: '3. Finalidad del Tratamiento de los Datos',
        paragraphs: [
          'La información recopilada a través de [NOMBRE DEL DOMINIO] es utilizada exclusivamente para las siguientes finalidades legítimas:',
        ],
        bullets: [
          'Atender y responder consultas técnicas, comerciales o de orientación sobre soluciones digitales y software.',
          'Elaborar cotizaciones, diagnósticos preliminares o propuestas comparativas acordes a las necesidades declaradas por el usuario.',
          'Coordinar y conectar al usuario solicitante con proveedores, implementadores o empresas de software recomendadas cuando la solicitud así lo requiera.',
          'Prevenir envíos automatizados (spam), fraudes y accesos no autorizados en los formularios del sitio.',
        ],
      },
      {
        id: 'transferencia-leads',
        heading: '4. Cesión o Transferencia de Solicitudes (Leads) a Empresas Aliadas',
        paragraphs: [
          'Dado que [NOMBRE DEL DOMINIO] opera como plataforma informativa, comparativa y de recomendación/referencia de servicios de software, tus datos de solicitud (lead) podrán ser compartidos con empresas aliadas o proveedores de software únicamente cuando hayas otorgado tu consentimiento previo, libre, expreso e informado mediante la casilla correspondiente antes de enviar el formulario.',
          'Cuando el usuario autoriza dicha conexión, los datos mínimos indispensables (nombre, contacto, empresa y requerimiento) se trasladan al proveedor seleccionado con el fin exclusivo de que pueda contactarte, presentar una demostración o enviarte una cotización. A partir de ese contacto directo, cada proveedor tercero es responsable independiente del tratamiento conforme a su propia política de privacidad.',
          'En ningún caso vendemos, alquilamos ni divulgamos bases de datos personales de manera masiva o sin autorización previa.',
        ],
      },
      {
        id: 'seguridad',
        heading: '5. Medidas de Seguridad Aplicadas',
        paragraphs: [
          '[NOMBRE DE LA EMPRESA O TITULAR] adopta medidas de seguridad técnicas y organizativas razonables para resguardar los datos personales contra pérdida, acceso no autorizado, alteración o divulgación indebida, entre ellas:',
        ],
        bullets: [
          'Transmisión cifrada de toda comunicación entre el navegador del usuario y los servidores mediante protocolos HTTPS / TLS vigentes.',
          'Principio de minimización: solicitamos exclusivamente los campos estrictamente necesarios para atender tu requerimiento.',
          'Controles anti-abuso en formularios (campos ocultos de verificación y limitación temporal de envíos) y acceso restringido al personal o fundadores encargados de la atención al cliente.',
        ],
      },
      {
        id: 'conservacion',
        heading: '6. Plazos de Conservación',
        paragraphs: [
          'Conservaremos tus datos personales durante [PLAZO DE CONSERVACIÓN] o durante el tiempo estrictamente necesario para responder tu consulta, dar seguimiento a la recomendación solicitada y cumplir con eventuales obligaciones administrativas o legales aplicables en [CIUDAD, PAÍS].',
          'Transcurrido dicho plazo, o ante la solicitud expresa de eliminación del titular, los datos serán suprimidos o anonimizados de forma segura.',
        ],
      },
      {
        id: 'derechos-arco',
        heading: '7. Ejercicio de Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)',
        paragraphs: [
          'De conformidad con los estándares constitucionales y principios de protección de datos vigentes en Bolivia y Latinoamérica, como titular de los datos personales tienes derecho en todo momento a:',
        ],
        bullets: [
          'Acceso: conocer qué datos tuyos se encuentran registrados y el uso o transferencias realizadas.',
          'Rectificación: solicitar la corrección o actualización de datos inexactos, incompletos o desactualizados.',
          'Cancelación / Supresión: solicitar la eliminación de tus registros cuando consideres que ya no son necesarios o revoques tu consentimiento.',
          'Oposición: oponerte al tratamiento de tus datos para fines específicos, incluidas comunicaciones comerciales o derivación a terceros.',
        ],
      },
      {
        id: 'contacto-arco',
        heading: '8. Procedimiento para Ejercer tus Derechos y Cambios en esta Política',
        paragraphs: [
          'Para ejercer cualquiera de tus derechos ARCO o revocar tu consentimiento, envía un correo electrónico a [CORREO DE CONTACTO] con el asunto "Ejercicio de Derechos ARCO", indicando tu nombre completo, el correo utilizado en el formulario y el detalle de tu petición. Responderemos en un plazo máximo de diez (10) días hábiles.',
          'Nos reservamos el derecho de actualizar esta Política de Privacidad para reflejar mejoras operativas o cambios normativos. La fecha vigente constará siempre en la parte superior del documento.',
        ],
      },
    ],
  },

  cookies: {
    id: 'cookies',
    slug: '/politica-de-cookies',
    kicker: 'TRANSPARENCIA DIGITAL · RASTREO Y ANALÍTICA',
    title: 'Política de Cookies',
    subtitle:
      'Explicación transparente sobre qué son las cookies, qué categorías utilizamos en nuestra plataforma para analítica y publicidad, y cómo puedes configurarlas, bloquearlas o eliminarlas en cualquier momento.',
    lastUpdated: '[FECHA DE ÚLTIMA ACTUALIZACIÓN]',
    sections: [
      {
        id: 'que-son',
        heading: '1. ¿Qué son las Cookies y Tecnologías Similares?',
        paragraphs: [
          'Las cookies son pequeños archivos de texto que los sitios web almacenan en tu navegador (computadora, tableta o teléfono móvil) al visitarlos. De forma complementaria, tecnologías como el almacenamiento local (localStorage) y los píxeles de medición permiten recordar tus preferencias de navegación y comprender cómo interactúan las personas con [NOMBRE DEL DOMINIO].',
          'Las cookies no dañan tu dispositivo y puedes revisarlas, bloquearlas o borrarlas cuando lo desees.',
        ],
      },
      {
        id: 'tipos-cookies',
        heading: '2. Tipos y Categorías de Cookies Utilizadas',
        paragraphs: [
          'En [NOMBRE DEL DOMINIO] clasificamos las cookies propias y de terceros en las siguientes tres categorías. Las cookies no esenciales (analítica y publicidad) se mantienen desactivadas por defecto hasta que otorgues tu autorización en el banner de consentimiento:',
        ],
        hasCookieTable: true,
      },
      {
        id: 'gestion-consentimiento',
        heading: '3. Gestión de Preferencias y Revocación en la Plataforma',
        paragraphs: [
          'Tu elección sobre el uso de cookies se guarda localmente en tu navegador mediante localStorage para respetar tus preferencias en visitas futuras sin mostrar el banner repetidamente.',
          'Puedes modificar o revocar tu consentimiento en cualquier momento haciendo clic en el siguiente botón o desde el enlace "Preferencias de cookies" disponible en el pie de página:',
        ],
        hasCookieSettingsAction: true,
      },
      {
        id: 'bloqueo-navegador',
        heading: '4. Cómo Bloquear o Eliminar Cookies desde tu Navegador',
        paragraphs: [
          'Además de nuestro panel de configuración, la mayoría de navegadores web permiten bloquear todas las cookies, aceptar solo cookies propias o eliminar las cookies almacenadas al cerrar sesión. Consulta los pasos según tu navegador:',
        ],
        bullets: [
          'Google Chrome: Configuración → Privacidad y seguridad → Cookies de terceros / Borrar datos de navegación.',
          'Mozilla Firefox: Ajustes → Privacidad y Seguridad → Cookies y datos del sitio → Limpiar datos / Protección antirrastreo.',
          'Apple Safari (macOS / iOS): Ajustes o Preferencias → Privacidad → Bloquear todas las cookies / Gestionar datos de sitios web.',
          'Microsoft Edge: Configuración → Cookies y permisos del sitio → Administrar y eliminar cookies y datos del sitio.',
        ],
      },
      {
        id: 'contacto-cookies',
        heading: '5. Alcance Técnico y Contacto',
        paragraphs: [
          'Ten en cuenta que bloquear estrictamente las cookies técnicas o el almacenamiento local puede impedir que se recuerde tu selección de idioma o que debas volver a confirmar tus preferencias de privacidad en futuras visitas.',
          'Si tienes dudas sobre las cookies o píxeles utilizados en [NOMBRE DEL DOMINIO], escríbenos a [CORREO DE CONTACTO] ([NOMBRE DE LA EMPRESA O TITULAR], [CIUDAD, PAÍS]).',
        ],
      },
    ],
  },

  terms: {
    id: 'terms',
    slug: '/terminos-y-condiciones',
    kicker: 'MARCO DE USO · PLATAFORMA DE REFERENCIA',
    title: 'Términos y Condiciones',
    subtitle:
      'Condiciones que regulan el acceso y uso de esta plataforma informativa, comparativa y de recomendación de servicios de software, la relación con proveedores terceros y la divulgación de afiliados.',
    lastUpdated: '[FECHA DE ÚLTIMA ACTUALIZACIÓN]',
    sections: [
      {
        id: 'objeto-plataforma',
        heading: '1. Objeto y Naturaleza de la Plataforma',
        paragraphs: [
          'El presente documento establece los Términos y Condiciones aplicables al acceso y uso del sitio web [NOMBRE DEL DOMINIO], administrado por [NOMBRE DE LA EMPRESA O TITULAR], con domicilio en [DIRECCIÓN FÍSICA], [CIUDAD, PAÍS].',
          '[NOMBRE DEL DOMINIO] actúa exclusivamente como una plataforma digital informativa, comparativa, de asesoría preliminar y de referencia/recomendación de soluciones tecnológicas y servicios de software ofrecidos por proveedores propios o terceros. Al navegar por el sitio o enviar un formulario de consulta, aceptas expresamente estos Términos.',
        ],
      },
      {
        id: 'proveedores-terceros',
        heading: '2. Exclusión de Responsabilidad frente a Proveedores Terceros',
        paragraphs: [
          'Cuando el usuario accede a plataformas externas mediante enlaces de recomendación o solicita ser puesto en contacto con un proveedor tercero de software, cualquier relación contractual, suscripción, facturación, implementación o soporte técnico posterior se establece directamente entre el usuario y dicho proveedor tercero.',
          'En consecuencia, [NOMBRE DE LA EMPRESA O TITULAR] no asume responsabilidad alguna por:',
        ],
        bullets: [
          'Interrupciones del servicio, fallas técnicas, errores de programación, pérdida de datos o incidentes de seguridad ocurridos en sistemas administrados por terceros.',
          'Cambios unilaterales en planes, tarifas, impuestos, monedas o condiciones comerciales publicados por fabricantes o proveedores externos de software.',
          'La calidad, idoneidad, tiempos de respuesta o cumplimiento de acuerdos de nivel de servicio (SLA) correspondientes al soporte técnico de terceros.',
        ],
      },
      {
        id: 'afiliados-comisiones',
        heading: '3. Divulgación Transparente sobre Enlaces de Afiliado y Comisiones',
        paragraphs: [
          'En cumplimiento de principios de transparencia comercial y defensa del consumidor en Bolivia y Latinoamérica, informamos claramente que [NOMBRE DEL DOMINIO] puede incluir enlaces de afiliado o participar en programas de referencia comercial con proveedores de software y herramientas digitales.',
          'Esto significa que, si el usuario contrata una solución o solicita una demostración a través de determinados enlaces o formularios de referencia en este sitio, [NOMBRE DE LA EMPRESA O TITULAR] puede recibir una comisión o compensación económica por parte del proveedor, sin que ello genere ningún costo adicional ni recargo en el precio final para el usuario.',
          'Nuestras guías, comparativas y recomendaciones se elaboran bajo criterios prácticos y técnicos orientados a las necesidades reales de cada negocio; no obstante, corresponde siempre al usuario evaluar y validar los términos finales del software antes de contratarlo.',
        ],
      },
      {
        id: 'uso-aceptable',
        heading: '4. Uso Aceptable y Veracidad de la Información',
        paragraphs: [
          'El usuario se compromete a utilizar [NOMBRE DEL DOMINIO] y sus formularios de forma lícita, proporcionando información veraz y absteniéndose de realizar envíos masivos automatizados, scraping abusivo o intentos de vulnerar la seguridad del sitio.',
          'Aunque revisamos periódicamente nuestras descripciones y referencias, las características funcionales o precios indicativos de herramientas terceras pueden variar sin previo aviso por parte de sus fabricantes.',
        ],
      },
      {
        id: 'propiedad-intelectual',
        heading: '5. Propiedad Intelectual',
        paragraphs: [
          'Todos los textos, gráficos, estructura de diseño, logotipos e identidad visual propios publicados en [NOMBRE DEL DOMINIO] pertenecen a [NOMBRE DE LA EMPRESA O TITULAR] o cuentan con licencia de uso. Los nombres comerciales, marcas y logotipos de soluciones de software terceras eventualmente citados pertenecen exclusivamente a sus respectivos propietarios.',
        ],
      },
      {
        id: 'jurisdiccion',
        heading: '6. Legislación Aplicable y Jurisdicción Competente',
        paragraphs: [
          'Los presentes Términos y Condiciones se rigen e interpretan conforme a las leyes vigentes en [CIUDAD, PAÍS].',
          'Para cualquier controversia, reclamo o interpretación derivada del acceso o uso de [NOMBRE DEL DOMINIO] que no pueda resolverse de manera directa y amistosa, las partes se someten expresamente a la jurisdicción de los tribunales ordinarios competentes de [CIUDAD, PAÍS], con renuncia a cualquier otro fuero o jurisdicción que pudiera corresponder.',
        ],
      },
      {
        id: 'contacto-terminos',
        heading: '7. Vigencia y Contacto',
        paragraphs: [
          'Podemos actualizar estos Términos y Condiciones periódicamente para reflejar nuevos servicios o disposiciones normativas. Ante cualquier consulta legal o comercial, contáctanos en [CORREO DE CONTACTO] o al teléfono [TELÉFONO DE CONTACTO].',
        ],
      },
    ],
  },
};
