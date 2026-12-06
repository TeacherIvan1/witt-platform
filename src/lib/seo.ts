import { useEffect } from 'react';
import type { Lang, PageRoute } from '../types/wittBrand';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<Lang, Record<PageRoute, RouteMeta>> = {
  es: {
    home: {
      title: 'witt — Whatever It Takes | Software SaaS, Web y Automatización',
      description:
        'witt (wittdev.com): software SaaS B2B, desarrollo web, catálogos QR, reservas, automatización, indexación Google, métricas, pauta digital y capacitación.',
    },
    work: {
      title: 'Proyectos y Soluciones | witt — Whatever It Takes',
      description:
        'Explora nuestras arquitecturas digitales en SaaS B2B, catálogos y menús QR, automatización de reservas, rediseño de marca, SEO técnico en Google y soporte.',
    },
    about: {
      title: 'Nosotros y Equipo Fundador | witt — Whatever It Takes',
      description:
        'Conoce al equipo fundador de witt (Majo Iriarte, Ricardo Rivero, Laura Ledezma e Ivan Mancilla), nuestros principios y metodología práctica para tu negocio.',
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
      title: 'witt — Whatever It Takes | B2B SaaS, Web Engineering & Automation',
      description:
        'witt (wittdev.com): modular B2B SaaS products, managed websites, booking flows, workflow automation, brand redesign, Google indexing, metrics, and team training.',
    },
    work: {
      title: 'Selected Work & Solutions | witt — Whatever It Takes',
      description:
        'Browse witt software solutions across B2B SaaS, mobile catalogs, workflow automation, technical Google indexing, analytics telemetry, and team enablement.',
    },
    about: {
      title: 'About Us & Founders | witt — Whatever It Takes',
      description:
        'Meet the four witt co-founders (Majo Iriarte, Ricardo Rivero, Laura Ledezma, and Ivan Mancilla), our operating rules, and how we empower client teams.',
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
