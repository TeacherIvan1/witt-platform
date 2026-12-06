import { ArrowLeft, Cookie, FileText, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { COOKIE_CATEGORY_TABLE, LEGAL_DOCUMENTS } from '../data/legalContent';
import { WITT_EASE } from '../lib/motion';
import type { LegalPageId, PageRoute } from '../types/wittBrand';

interface LegalPageProps {
  page: LegalPageId;
  onNavigate: (next: PageRoute) => void;
  onOpenCookieSettings: () => void;
}

const PLACEHOLDER_RE = /(\[[A-ZÁÉÍÓÚÑ0-9 ,./_-]+\])/g;

function renderWithHighlightedPlaceholders(text: string) {
  const parts = text.split(PLACEHOLDER_RE);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={`${part}-${idx}`}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded bg-[#F5F6FA] border border-[#343A46]/30 font-mono text-[0.88em] font-semibold text-[#111318]"
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function LegalPage({ page, onNavigate, onOpenCookieSettings }: LegalPageProps) {
  const doc = LEGAL_DOCUMENTS[page];

  const tabs: { id: LegalPageId; label: string; slug: string; icon: typeof ShieldCheck }[] = [
    {
      id: 'privacy',
      label: 'Política de Privacidad',
      slug: '#/politica-de-privacidad',
      icon: ShieldCheck,
    },
    {
      id: 'cookies',
      label: 'Política de Cookies',
      slug: '#/politica-de-cookies',
      icon: Cookie,
    },
    {
      id: 'terms',
      label: 'Términos y Condiciones',
      slug: '#/terminos-y-condiciones',
      icon: FileText,
    },
  ];

  const scrollToSection = (sectionId: string, e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      data-cursor-theme="light"
      className="pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-28 bg-[#F5F6FA] min-h-screen"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Top Back Link + Legal Route Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DCE0E7] pb-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            data-cursor="pointer"
            className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#DCE0E7] text-xs sm:text-sm font-bold text-[#343A46] hover:bg-[#343A46] hover:text-[#F5F6FA] transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al inicio</span>
          </button>

          <nav aria-label="Páginas legales" className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = tab.id === page;
              return (
                <a
                  key={tab.id}
                  href={tab.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(tab.id);
                  }}
                  data-cursor="pointer"
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                    active
                      ? 'bg-[#343A46] text-[#F5F6FA] border-[#111318] shadow-sm'
                      : 'bg-[#FFFFFF] text-[#343A46] border-[#DCE0E7] hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#111318]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#B7F000]' : ''}`} />
                  <span>{tab.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Hero Heading */}
        <motion.div
          key={`legal-head-${page}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: WITT_EASE }}
          className="space-y-4 max-w-[920px]"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="witt-kicker-bar" />
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#343A46]">
              {doc.kicker}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-[#B7F000] text-[#111318] border border-[#111318] text-[11px] font-bold">
              {doc.slug}
            </span>
          </div>

          <h1 className="font-display-witt font-extrabold uppercase text-[#111318] text-4xl sm:text-6xl leading-[0.98] tracking-[-0.03em]">
            {doc.title}
          </h1>

          <p className="text-base sm:text-lg text-[#525866] leading-relaxed">{doc.subtitle}</p>

          <div className="text-xs font-semibold text-[#69707E]">
            Última actualización:{' '}
            <span className="font-mono font-bold text-[#111318]">{doc.lastUpdated}</span>
          </div>
        </motion.div>

        {/* 12-Col Editorial Content: Sticky TOC + Full Legal Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Index */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start rounded-2xl bg-[#FFFFFF] border border-[#DCE0E7] p-5 sm:p-6 shadow-editorial space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#343A46] border-b border-[#DCE0E7] pb-3">
              Índice del documento
            </div>
            <ul className="space-y-2">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => scrollToSection(section.id, e)}
                    className="block text-xs sm:text-sm font-semibold text-[#525866] hover:text-[#111318] hover:translate-x-1 transition-all py-1"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#DCE0E7] text-[11px] text-[#69707E] leading-snug">
              Los campos entre corchetes{' '}
              <span className="font-mono font-semibold text-[#111318]">[CAMPO]</span> deben
              reemplazarse con los datos legales definitivos del titular.
            </div>
          </aside>

          {/* Main Document Card */}
          <article className="lg:col-span-8 rounded-3xl bg-[#FFFFFF] border border-[#DCE0E7] p-6 sm:p-10 shadow-editorial space-y-9">
            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 space-y-3.5">
                <h2 className="font-display-witt text-xl sm:text-2xl font-extrabold text-[#111318]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[#343A46]/90 leading-[1.72]"
                  >
                    {renderWithHighlightedPlaceholders(p)}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-1 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#343A46]/90 leading-[1.65]"
                      >
                        <span className="mt-2 w-2 h-2 rounded-sm bg-[#B7F000] border border-[#111318] shrink-0" />
                        <span>{renderWithHighlightedPlaceholders(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.hasCookieTable && (
                  <div className="overflow-x-auto rounded-2xl border border-[#DCE0E7] mt-4">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#343A46] text-[#F5F6FA]">
                          <th className="py-3 px-4 font-bold">Categoría</th>
                          <th className="py-3 px-4 font-bold">Finalidad</th>
                          <th className="py-3 px-4 font-bold">Ejemplos / Proveedor</th>
                          <th className="py-3 px-4 font-bold">Duración</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE0E7] bg-[#FFFFFF]">
                        {COOKIE_CATEGORY_TABLE.map((row) => (
                          <tr key={row.category} className="align-top">
                            <td className="py-3 px-4 font-extrabold text-[#111318] whitespace-nowrap">
                              {row.category}
                            </td>
                            <td className="py-3 px-4 text-[#343A46] leading-relaxed">
                              {row.purpose}
                            </td>
                            <td className="py-3 px-4 text-[#525866] font-medium">
                              {row.examples}
                            </td>
                            <td className="py-3 px-4 text-[#525866] whitespace-nowrap">
                              {row.retention}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.hasCookieSettingsAction && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={onOpenCookieSettings}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B7F000] text-[#111318] text-xs sm:text-sm font-extrabold border border-[#111318] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>Configurar preferencias de cookies</span>
                    </button>
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
