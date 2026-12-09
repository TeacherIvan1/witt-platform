import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Linkedin, Mail, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, FOUNDERS_BY_LANG } from '../data/wittBrandData';
import { trackEvent } from '../lib/analytics';
import { WITT_EASE, WITT_SPRING } from '../lib/motion';
import type { FounderMember, Lang } from '../types/wittBrand';

interface WittTeamSectionProps {
  lang: Lang;
  onSelectFounderTalk?: (founderName: string, founderId?: string) => void;
}

/**
 * Etapa 06: Team Section + Structured Spring Bio Modals.
 * Showcases the 4 founders (`Laura Ledezma`, `Majo Iriarte`, `Ricardo Rivero`, `Teacher Ivan`)
 * with existing portraits untouched and structured expanded bios on click.
 */
export function WittTeamSection({ lang, onSelectFounderTalk }: WittTeamSectionProps) {
  const [selectedFounder, setSelectedFounder] = useState<FounderMember | null>(null);
  const founders = FOUNDERS_BY_LANG[lang];

  useEffect(() => {
    if (!selectedFounder) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedFounder(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedFounder]);

  // Keep selected founder synced when toggling ES/EN
  const modalFounder = selectedFounder
    ? founders.find((f) => f.id === selectedFounder.id) ?? selectedFounder
    : null;

  return (
    <section
      id="el-equipo"
      data-cursor-theme="dark"
      className="relative bg-[#343A46] text-[#F5F6FA] py-12 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Dynamic Digital diagonal dark contrast panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 w-[44%] h-full bg-[#111318]/35"
        style={{ transform: 'skew(-25deg)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 w-44 h-3 bg-[#B7F000]"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-3 sm:gap-4 mb-7 sm:mb-14">
          <div className="lg:col-span-3 flex items-center gap-3">
            <span className="witt-kicker-bar" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#B7F000]">
              {lang === 'es' ? 'EL EQUIPO' : 'THE TEAM'}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: WITT_EASE }}
            className="lg:col-span-6 text-left lg:text-center"
          >
            <h2 className="font-display-witt font-extrabold uppercase text-[#F5F6FA] text-3xl sm:text-5xl lg:text-[64px] leading-[0.95] tracking-[-0.03em]">
              {lang === 'es' ? (
                <>
                  CUATRO PERSPECTIVAS.
                  <br />
                  UN MISMO PROPÓSITO.
                </>
              ) : (
                <>
                  FOUR PERSPECTIVES.
                  <br />
                  ONE SHARED PURPOSE.
                </>
              )}
            </h2>
          </motion.div>

          <div className="lg:col-span-3 hidden lg:flex justify-end">
            <span className="px-4 py-1.5 rounded-full bg-[#111318] text-[#B7F000] border border-[#B7F000]/45 text-xs font-bold uppercase tracking-wider">
              {lang === 'es' ? '4 FUNDADORES · CONÓCENOS' : '4 FOUNDERS · MEET US'}
            </span>
          </div>
        </div>

        {/* 2x2 Compact Mobile Portrait Grid -> 4-col Desktop (existing portraits untouched) */}
        <div data-team-grid="responsive" className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-5">
          {founders.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: WITT_EASE }}
              className="group flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedFounder(founder)}
                data-cursor="view"
                data-cursor-label={lang === 'es' ? 'Ver bio ↗' : 'View bio ↗'}
                data-founder-card={founder.id}
                aria-label={`${founder.name} — ${lang === 'es' ? 'Abrir biografía' : 'Open bio'}`}
                className="relative aspect-[4/5] w-full rounded-[16px] sm:rounded-[22px] overflow-hidden bg-[#F5F6FA] border-2 border-[#111318] shadow-editorial-dark p-1 sm:p-1.5 text-left transition-transform duration-300 group-hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-[#B7F000]"
              >
                <div className="relative w-full h-full rounded-[12px] sm:rounded-[15px] overflow-hidden bg-[#ECEAE7]">
                  <img
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                  <div className="hidden sm:block absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#111318]/95 via-[#111318]/80 to-transparent text-[#F5F6FA] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-xs leading-snug text-[#F5F6FA]/95 mb-2.5 line-clamp-3">
                      {founder.bio}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {founder.pillars.map((pill) => (
                        <span
                          key={pill}
                          className="px-2 py-0.5 rounded bg-[#B7F000] text-[#111318] text-[10px] font-bold uppercase"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>

              <div className="mt-2.5 sm:mt-4 flex items-start justify-between gap-1.5 sm:gap-2">
                <div className="min-w-0">
                  <h3 className="font-display-witt text-base sm:text-2xl lg:text-[26px] font-extrabold text-[#F5F6FA] tracking-tight leading-tight truncate">
                    <button
                      type="button"
                      onClick={() => setSelectedFounder(founder)}
                      className="text-left hover:text-[#B7F000] transition-colors"
                    >
                      {founder.name}
                    </button>
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] text-[#B7F000] line-clamp-2">
                    {founder.role}
                  </p>
                  <p className="hidden sm:block mt-1.5 text-xs font-medium text-[#C9CDD5] leading-relaxed">
                    {founder.specialty}
                  </p>
                </div>

                {onSelectFounderTalk && (
                  <button
                    type="button"
                    onClick={() => onSelectFounderTalk(founder.name, founder.id)}
                    data-cursor="pointer"
                    title={
                      lang === 'es'
                        ? `Conversar con ${founder.name}`
                        : `Chat with ${founder.name}`
                    }
                    className="mt-0.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#111318] border border-[#B7F000]/60 text-[#B7F000] flex items-center justify-center hover:bg-[#B7F000] hover:text-[#111318] transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Centered Spring-Animated Structured Founder Bio Modal */}
      <AnimatePresence>
        {modalFounder && (
          <motion.div
            key="witt-founder-bio-modal"
            data-cursor-theme="dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedFounder(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={modalFounder.fullName}
            className="fixed inset-0 z-[95] bg-[#111318]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              data-cursor-theme="light"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={WITT_SPRING}
              className="relative w-full max-w-[900px] rounded-[28px] bg-[#F5F6FA] text-[#111318] border-2 border-[#111318] shadow-editorial-dark overflow-hidden my-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedFounder(null)}
                data-cursor="pointer"
                aria-label={lang === 'es' ? 'Cerrar ficha' : 'Close bio modal'}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#111318] text-[#111318] flex items-center justify-center hover:bg-[#B7F000] transition-colors shadow-sm"
              >
                <X className="w-5 h-5 stroke-[2.4]" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Portrait Frame */}
                <div className="md:col-span-4 bg-[#343A46] p-4 sm:p-5 flex items-center justify-center relative">
                  <div className="relative aspect-[4/5] w-full max-w-[260px] md:max-w-none rounded-2xl overflow-hidden border-2 border-[#B7F000] bg-[#ECEAE7] shadow-lg">
                    <img
                      src={modalFounder.image}
                      alt={modalFounder.fullName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Right Structured Founder Bio (Etapa 06) */}
                <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-4 pr-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#343A46] text-[#B7F000] text-[11px] font-extrabold uppercase tracking-[0.1em]">
                        <span className="w-2 h-2 rounded-full bg-[#B7F000]" />
                        <span>{modalFounder.role}</span>
                      </div>

                      <h3 className="mt-2.5 font-display-witt text-3xl sm:text-4xl font-extrabold uppercase text-[#111318] leading-none">
                        {modalFounder.fullName}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCE0E7] p-4 space-y-1">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#343A46]">
                          {lang === 'es' ? 'Perfil profesional' : 'Professional profile'}
                        </div>
                        <p className="text-xs sm:text-sm text-[#343A46]/90 leading-relaxed">
                          {modalFounder.professionalProfile}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCE0E7] p-4 space-y-1">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#343A46]">
                          {lang === 'es' ? 'Mi aporte a WITT' : 'My contribution to WITT'}
                        </div>
                        <p className="text-xs sm:text-sm text-[#343A46]/90 leading-relaxed">
                          {modalFounder.contribution}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#343A46]">
                        {lang === 'es' ? 'Áreas de especialización' : 'Areas of expertise'}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {modalFounder.pillars.map((pillar) => (
                          <span
                            key={pillar}
                            className="px-3 py-1 rounded-md bg-[#B7F000] text-[#111318] border border-[#111318] text-xs font-extrabold uppercase"
                          >
                            {pillar}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#343A46] text-[#F5F6FA] p-4 space-y-1">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B7F000]">
                        {lang === 'es' ? 'Mi forma de trabajar' : 'How I work'}
                      </div>
                      <p className="text-xs sm:text-sm text-[#F5F6FA]/95 italic leading-relaxed">
                        {modalFounder.workPhilosophy}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DCE0E7] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-[#343A46]">
                      <a
                        href={`mailto:${modalFounder.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#111318] hover:underline"
                      >
                        <Mail className="w-4 h-4" />
                        <span>{modalFounder.email}</span>
                      </a>
                      {modalFounder.linkedinUrl && (
                        <a
                          href={modalFounder.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#111318] hover:underline"
                        >
                          <Linkedin className="w-4 h-4" />
                          <span>LinkedIn</span>
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={buildWhatsAppUrl(
                          lang === 'es'
                            ? `Hola ${modalFounder.fullName} y equipo witt, me gustaría conversar sobre un proyecto digital.`
                            : `Hi ${modalFounder.fullName} & witt team, I'd like to discuss a digital project.`,
                          modalFounder.whatsappDigits
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            contact: modalFounder.fullName,
                            source: 'founder_bio_modal',
                          })
                        }
                        data-cursor="pointer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B7F000] text-[#111318] text-xs font-extrabold border border-[#111318] shadow-ink hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{modalFounder.whatsappDisplay}</span>
                      </a>

                      {onSelectFounderTalk && (
                        <button
                          type="button"
                          onClick={() => {
                            const founderName = modalFounder.fullName;
                            const founderId = modalFounder.id;
                            setSelectedFounder(null);
                            onSelectFounderTalk(founderName, founderId);
                          }}
                          data-cursor="pointer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111318] text-[#F5F6FA] text-xs font-bold hover:bg-[#343A46] transition-colors"
                        >
                          <span>{lang === 'es' ? 'Enviar consulta' : 'Send inquiry'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#B7F000]" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
