import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Send } from 'lucide-react';
import { SERVICE_PILLARS, WITT_BRAND } from '../data/wittData';
import type { ServiceId } from '../types/witt';
import { SparkKnotEmblem, WittWordmark } from './WittBrandMarks';

interface LetsTalkModalProps {
  open: boolean;
  initialService?: ServiceId;
  initialFounder?: string;
  onClose: () => void;
}

export function LetsTalkModal({
  open,
  initialService,
  initialFounder,
  onClose,
}: LetsTalkModalProps) {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(
    initialService ? [initialService] : ['saas']
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedServices((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService]
      );
    }
  }, [initialService]);

  useEffect(() => {
    if (initialFounder) {
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `Hola ${initialFounder} y equipo de witt: queremos conversar sobre un proyecto.`
      );
    }
  }, [initialFounder]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="lets-talk-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Hablemos con witt"
          className="fixed inset-0 z-[90] bg-[#1A4BFF] text-[#F6F4EE] overflow-y-auto"
        >
          <motion.div
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-screen max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-8 flex flex-col justify-between"
          >
            {/* Top Bar: Spark-Knot + witt (negative) + Pill Cerrar */}
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2.5">
                <SparkKnotEmblem size={32} />
                <WittWordmark variant="cobalt" className="h-7 w-auto" />
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C8F53B] text-[#141413] border-2 border-[#141413] text-sm font-bold shadow-ink hover:bg-[#F6F4EE] transition-colors"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
                <span>Cerrar</span>
              </button>
            </div>

            {/* Main Two-Column Content */}
            <div className="my-8 sm:my-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Giant Headline + Service Selector & Inquiry Form */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="font-display-witt font-extrabold uppercase text-[#F6F4EE] text-5xl sm:text-7xl lg:text-[82px] leading-[0.88] tracking-[-0.03em]">
                    ¿QUIERES ARRANCAR
                    <br />
                    UN NUEVO PROYECTO?
                  </h2>
                  <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#C8F53B] tracking-tight">
                    ¡o simplemente pasar a saludar!
                  </p>
                </div>

                {submitted ? (
                  <div className="rounded-3xl bg-[#F6F4EE] text-[#141413] border-2 border-[#141413] p-7 sm:p-8 shadow-ink-lg space-y-4 max-w-[620px]">
                    <div className="w-12 h-12 rounded-full bg-[#C8F53B] text-[#141413] border-2 border-[#141413] flex items-center justify-center">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <h3 className="font-display-witt text-2xl font-extrabold">
                      Listo, {name || 'equipo'}. Ya nos ponemos en marcha.
                    </h3>
                    <p className="text-sm sm:text-base text-[#4B4A45] leading-relaxed">
                      Uno de nuestros cuatro fundadores te responderá en{' '}
                      <strong className="text-[#141413]">{email}</strong> en menos de 1 día hábil
                      con un plan concreto para:{' '}
                      <strong className="text-[#1A4BFF]">
                        {selectedServices
                          .map((id) => SERVICE_PILLARS.find((p) => p.id === id)?.shortLabel)
                          .filter(Boolean)
                          .join(', ')}
                      </strong>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-6 py-2.5 rounded-full bg-[#141413] text-[#F6F4EE] text-sm font-bold hover:bg-[#1A4BFF] transition-colors"
                    >
                      Volver a witt
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl bg-[#F6F4EE] text-[#141413] border-2 border-[#141413] p-5 sm:p-7 shadow-ink-lg space-y-5 max-w-[650px]"
                  >
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4B4A45] mb-2.5">
                        1. Selecciona áreas de SaaS y crecimiento
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {SERVICE_PILLARS.map((pillar) => {
                          const active = selectedServices.includes(pillar.id);
                          return (
                            <button
                              key={pillar.id}
                              type="button"
                              onClick={() => toggleService(pillar.id)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-[1.5px] transition-all ${
                                active
                                  ? 'bg-[#141413] text-[#C8F53B] border-[#141413]'
                                  : 'bg-white text-[#141413] border-[#141413]/30 hover:border-[#1A4BFF] hover:text-[#1A4BFF]'
                              }`}
                            >
                              {pillar.shortLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block font-mono text-[11px] font-bold uppercase text-[#4B4A45] mb-1">
                          Tu nombre
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Rivera"
                          className="w-full rounded-xl border-[1.5px] border-[#141413]/30 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A4BFF]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-bold uppercase text-[#4B4A45] mb-1">
                          Correo corporativo
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@empresa.com"
                          className="w-full rounded-xl border-[1.5px] border-[#141413]/30 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A4BFF]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-bold uppercase text-[#4B4A45] mb-1">
                        ¿Qué vamos a construir o destrabar?
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntanos sobre tu producto SaaS, automatizaciones, rediseño de marca, indexación o campañas..."
                        className="w-full rounded-xl border-[1.5px] border-[#141413]/30 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A4BFF]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#C8F53B] text-[#141413] text-sm font-extrabold border-2 border-[#141413] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                    >
                      <span>Enviar solicitud a los fundadores</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: Direct Emails + Editorial Hand holding "HABLEMOS" Card */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pt-4">
                <div className="space-y-7">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#C8F53B]">
                      CONSULTAS Y DEMOS SAAS
                    </div>
                    <a
                      href={`mailto:${WITT_BRAND.email}`}
                      className="mt-1 inline-block text-2xl sm:text-3xl font-bold text-[#F6F4EE] hover:underline"
                    >
                      {WITT_BRAND.email}
                    </a>
                  </div>

                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#C8F53B]">
                      MESA DIRECTA DE FUNDADORES
                    </div>
                    <a
                      href={`mailto:${WITT_BRAND.partnersEmail}`}
                      className="mt-1 inline-block text-2xl sm:text-3xl font-bold text-[#F6F4EE] hover:underline"
                    >
                      {WITT_BRAND.partnersEmail}
                    </a>
                  </div>
                </div>

                {/* Editorial Line-Art Hand holding "HABLEMOS" Smiley Card */}
                <div className="flex justify-center lg:justify-start pt-2">
                  <svg
                    viewBox="0 0 320 290"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[240px] sm:w-[280px] h-auto"
                    role="img"
                    aria-label="Mano sosteniendo una tarjeta que dice Hablemos"
                  >
                    <g transform="rotate(8 175 96)">
                      <rect
                        x="54"
                        y="32"
                        width="230"
                        height="112"
                        rx="10"
                        fill="#F6F4EE"
                        stroke="#141413"
                        strokeWidth="4.5"
                      />
                      <text
                        x="169"
                        y="90"
                        textAnchor="middle"
                        fill="#1A4BFF"
                        fontSize="38"
                        fontWeight="800"
                        fontFamily="Bricolage Grotesque, sans-serif"
                        letterSpacing="-1"
                      >
                        HABLEMOS
                      </text>
                      <circle
                        cx="212"
                        cy="118"
                        r="14"
                        fill="#C8F53B"
                        stroke="#141413"
                        strokeWidth="3.5"
                      />
                      <circle cx="207" cy="115" r="2" fill="#141413" />
                      <circle cx="217" cy="115" r="2" fill="#141413" />
                      <path
                        d="M205 122 C208 126, 216 126, 219 122"
                        stroke="#141413"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </g>

                    {/* Hand gripping the bottom of the card */}
                    <path
                      d="M116 286 L108 164 C108 140, 126 118, 138 118 C150 118, 152 138, 150 162 L152 184 L164 148 C170 132, 186 136, 184 156 L176 196 L190 176 C202 164, 218 174, 210 194 L200 218 C214 214, 222 226, 212 244 L198 286 Z"
                      fill="#C8F53B"
                      stroke="#141413"
                      strokeWidth="4.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M138 158 L138 206 M174 186 L166 226 M198 206 L186 238"
                      stroke="#141413"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom Outlined Social Pills */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/25">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${WITT_BRAND.email}?subject=Consulta%20Instagram%20witt`}
                  className="px-6 py-2.5 rounded-full border border-[#F6F4EE]/75 text-[#F6F4EE] text-sm font-bold hover:bg-[#C8F53B] hover:text-[#141413] hover:border-[#141413] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={`mailto:${WITT_BRAND.email}?subject=Consulta%20LinkedIn%20witt`}
                  className="px-6 py-2.5 rounded-full border border-[#F6F4EE]/75 text-[#F6F4EE] text-sm font-bold hover:bg-[#C8F53B] hover:text-[#141413] hover:border-[#141413] transition-colors"
                >
                  LinkedIn
                </a>
              </div>
              <span className="font-mono text-xs text-[#F6F4EE]/85">
                Presiona ESC o haz clic en Cerrar en cualquier momento
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
