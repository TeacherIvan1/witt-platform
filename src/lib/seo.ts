import { useEffect } from 'react';
import type { Lang, PageRoute } from '../types/wittBrand';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<Lang, Record<PageRoute, RouteMeta>> = {
  es: {
    home: {
      title: 'witt — Whatever It Takes | Tecnología que resuelve para tu negocio',
      description:
        'witt (wittdev.com): desarrollo web, sistemas a medida, automatización de procesos, visibilidad en Google, analítica digital y capacitación.',
    },
    work: {
      title: 'Soluciones y Servicios | witt — Whatever It Takes',
      description:
        'Explora nuestras soluciones en desarrollo web, catálogos QR, sistemas de reservas y gestión, automatización, diseño de marca, visibilidad en Google y capacitación.',
    },
    about: {
      title: 'Nosotros y Equipo Fundador | witt — Whatever It Takes',
      description:
        'Conoce al equipo fundador de witt (Laura Ledezma, Majo Iriarte, Ricardo Rivero e Ivan Mancilla), nuestra forma de trabajar y cómo acompañamos a tu negocio.',
    },
    privacy: {
      title: 'Política de Privacidad | witt',
      description:
        'Política de Privacidad sobre recopilación de datos en formularios, consentimiento para cesión de leads, medidas de seguridad y ejercicio de derechos ARCO.',
    },
    cookies: {
      title: 'Política de Cookies | witt',
      description:
        'Información sobre cookies técnicas, analíticas y publicitarias empleadas en la plataforma y cómo gestionar o bloquear cookies desde tu navegador.',
    },
    terms: {
      title: 'Términos y Condiciones | witt',
      description:
        'Términos y Condiciones de uso de la plataforma comparativa y de referencia de soluciones de software, divulgación de afiliados y jurisdicción aplicable.',
    },
  },
  en: {
    home: {
      title: 'witt — Whatever It Takes | Technology That Solves for Business',
      description:
        'witt (wittdev.com): web development, custom systems, process automation, brand design, Google visibility, digital analytics, and team training.',
    },
    work: {
      title: 'Solutions & Services | witt — Whatever It Takes',
      description:
        'Explore witt solutions across websites, QR catalogs, custom management systems, workflow automation, Google visibility, digital ads, and team training.',
    },
    about: {
      title: 'About Us & Founders | witt — Whatever It Takes',
      description:
        'Meet the four witt co-founders (Laura Ledezma, Majo Iriarte, Ricardo Rivero, and Ivan Mancilla), our operating principles, and how we support client teams.',
    },
    privacy: {
      title: 'Privacy Policy | witt',
      description:
        'Privacy Policy detailing form data collection, prior consent for lead sharing, security safeguards, retention periods, and ARCO rights.',
    },
    cookies: {
      title: 'Cookie Policy | witt',
      description:
        'Details on essential, analytics, and advertising cookies used on this platform and browser settings to manage or block cookies.',
    },
    terms: {
      title: 'Terms & Conditions | witt',
      description:
        'Terms of use governing informational software referrals, third-party vendor disclaimers, affiliate disclosure, and governing jurisdiction.',
    },
  },
};

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.content = content;
}

export function useRouteSeo(route: PageRoute, lang: Lang): RouteMeta {
  const meta = ROUTE_META[lang][route];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
  }, [lang, meta.description, meta.title]);

  return meta;
}
