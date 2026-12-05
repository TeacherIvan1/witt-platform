import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDERS_BY_LANG } from '../data/wittBrandData';
import type { Lang } from '../types/wittBrand';

interface WittTeamSectionProps {
  lang: Lang;
  onSelectFounderTalk?: (founderName: string) => void;
}

export function WittTeamSection({ lang, onSelectFounderTalk }: WittTeamSectionProps) {
  const [activeFounder, setActiveFounder] = useState<string | null>(null);
  const founders = FOUNDERS_BY_LANG[lang];

  return (
    <section
      id="el-equipo"
      className="relative bg-[#343A46] text-[#F5F6FA] py-20 sm:py-28 lg:py-32 overflow-hidden"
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
        {/* Header matching two26.studio/about */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4 mb-12 sm:mb-16">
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
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-left lg:text-center"
          >
            <h2 className="font-display-witt font-extrabold uppercase text-[#F5F6FA] text-5xl sm:text-7xl lg:text-[82px] leading-[0.9] tracking-[-0.03em]">
              {lang === 'es' ? (
                <>
                  BÁSICAMENTE
                  <br />
                  SOMOS TODOS
                </>
              ) : (
                <>
                  THIS IS PRETTY
                  <br />
                  MUCH EVERYONE
                </>
              )}
            </h2>
          </motion.div>

          <div className="lg:col-span-3 hidden lg:flex justify-end">
            <span className="px-4 py-1.5 rounded-full bg-[#111318] text-[#B7F000] border border-[#B7F000]/45 text-xs font-bold uppercase tracking-wider">
              {lang === 'es' ? '4 Fundadores · Trato Directo' : '4 Founders · Direct Access'}
            </span>
          </div>
        </div>

        {/* 4 Cohesive Studio Portraits (aspect-[4/5], object-top so heads/eyes are never cropped) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {founders.map((founder, idx) => {
            const isExpanded = activeFounder === founder.id;
            return (
              <motion.article
                key={founder.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveFounder(isExpanded ? null : founder.id)}
                  className="relative aspect-[4/5] w-full rounded-[22px] overflow-hidden bg-[#F5F6FA] border-2 border-[#111318] shadow-editorial-dark p-1.5 text-left transition-transform duration-300 group-hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#B7F000]"
                  aria-expanded={isExpanded}
                >
                  <div className="relative w-full h-full rounded-[15px] overflow-hidden bg-[#ECEAE7]">
                    <img
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Crisp dark scrim overlay on hover/click ensuring legible text */}
                    <div
                      className={`absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#111318]/95 via-[#111318]/82 to-transparent text-[#F5F6FA] transition-opacity duration-300 ${
                        isExpanded ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <p className="text-xs leading-snug text-[#F5F6FA]/95 mb-2.5">{founder.bio}</p>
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

                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display-witt text-2xl sm:text-[26px] font-extrabold text-[#F5F6FA] tracking-tight leading-tight">
                      {founder.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.07em] text-[#B7F000]">
                      {founder.role}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#C9CDD5]">
                      {founder.specialty}
                    </p>
                  </div>

                  {onSelectFounderTalk && (
                    <button
                      type="button"
                      onClick={() => onSelectFounderTalk(founder.name)}
                      title={
                        lang === 'es'
                          ? `Conversar con ${founder.name}`
                          : `Chat with ${founder.name}`
                      }
                      className="mt-1 w-8 h-8 rounded-full bg-[#111318] border border-[#B7F000]/60 text-[#B7F000] flex items-center justify-center hover:bg-[#B7F000] hover:text-[#111318] transition-colors shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
