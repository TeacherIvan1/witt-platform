import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDERS } from '../data/wittData';

interface TeamSectionProps {
  onSelectFounderTalk?: (founderName: string) => void;
}

export function TeamSection({ onSelectFounderTalk }: TeamSectionProps) {
  const [activeFounder, setActiveFounder] = useState<string | null>(null);

  return (
    <section
      id="el-equipo"
      className="relative bg-[#1A4BFF] text-[#F6F4EE] py-20 sm:py-28 lg:py-32 border-y-2 border-[#141413]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4 mb-12 sm:mb-16">
          <div className="lg:col-span-3">
            <span className="inline-block px-3 py-1 rounded-full bg-[#C8F53B] text-[#141413] border border-[#141413] font-mono text-xs font-bold uppercase tracking-[0.14em]">
              EL EQUIPO
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 text-left lg:text-center"
          >
            <h2 className="font-display-witt font-extrabold uppercase text-[#F6F4EE] text-5xl sm:text-7xl lg:text-[84px] leading-[0.9] tracking-[-0.03em]">
              BÁSICAMENTE
              <br />
              SOMOS TODOS
            </h2>
          </motion.div>
          <div className="lg:col-span-3 hidden lg:flex justify-end">
            <span className="px-4 py-1.5 rounded-full bg-[#141413] text-[#C8F53B] border border-[#C8F53B]/50 text-xs font-mono font-bold uppercase tracking-wider">
              4 Fundadores · 100% Senior
            </span>
          </div>
        </div>

        {/* 4 Founder Portrait Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {FOUNDERS.map((founder, idx) => {
            const isExpanded = activeFounder === founder.id;
            return (
              <motion.article
                key={founder.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveFounder(isExpanded ? null : founder.id)}
                  className="relative aspect-[4/5] w-full rounded-[22px] overflow-hidden bg-[#F6F4EE] border-2 border-[#141413] shadow-ink-lg p-1.5 text-left transition-transform duration-300 group-hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#C8F53B]"
                  aria-expanded={isExpanded}
                >
                  <div className="relative w-full h-full rounded-[15px] overflow-hidden bg-[#EAE6DC]">
                    <img
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role} en witt`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Bio & Pillar pills overlay on hover/click */}
                    <div
                      className={`absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#141413]/95 via-[#141413]/80 to-transparent text-[#F6F4EE] transition-opacity duration-300 ${
                        isExpanded ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <p className="text-xs leading-snug text-[#F6F4EE]/95 mb-2.5">{founder.bio}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {founder.pillars.map((pill) => (
                          <span
                            key={pill}
                            className="px-2 py-0.5 rounded-full bg-[#C8F53B] text-[#141413] text-[10px] font-mono font-bold uppercase"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Name & Role on vivid Electric Cobalt */}
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display-witt text-2xl sm:text-[26px] font-extrabold text-[#F6F4EE] tracking-tight leading-tight">
                      {founder.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#C8F53B] font-bold">
                      {founder.role}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#F6F4EE]/85">
                      {founder.specialty}
                    </p>
                  </div>

                  {onSelectFounderTalk && (
                    <button
                      type="button"
                      onClick={() => onSelectFounderTalk(founder.name)}
                      title={`Iniciar conversación con ${founder.name}`}
                      className="mt-1 w-8 h-8 rounded-full bg-[#141413] border border-[#C8F53B] text-[#C8F53B] flex items-center justify-center hover:bg-[#C8F53B] hover:text-[#141413] transition-colors shrink-0"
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
