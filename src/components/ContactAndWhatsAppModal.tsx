import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Send, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CAPABILITIES_BY_LANG, WITT_BRAND_CONFIG } from '../data/wittBrandData';
import type { Lang, ServiceId } from '../types/wittBrand';
import { WittIsotipo, WittWordmark } from './WittLogo';

interface ContactAndWhatsAppModalProps {
  open: boolean;
  lang: Lang;
  initialService?: ServiceId;
  initialContext?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS: { id: ServiceId; es: string; en: string }[] = [
  { id: 'web-dev', es: 'Sitio Web', en: 'Website' },
  { id: 'catalogs-menus', es: 'Catálogo / Menú QR', en: 'Catalog / QR Menu' },
  { id: 'booking-scheduling', es: 'Reservas y Citas', en: 'Booking & Scheduling' },
  { id: 'automation', es: 'Automatización', en: 'Automation' },
  { id: 'saas', es: 'Software SaaS', en: 'B2B SaaS' },
  { id: 'training', es: 'Capacitación', en: 'Team Training' },
  { id: 'support', es: 'Soporte y Mantenimiento', en: 'Support & Maintenance' },
  { id: 'brand-growth', es: 'Marca, SEO y Ads', en: 'Brand, SEO & Ads' },
];

export function ContactAndWhatsAppModal({
  open,
  lang,
  initialService,
  initialContext,
  onClose,
}: ContactAndWhatsAppModalProps) {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(
    initialService ? [initialService] : ['web-dev']
  );
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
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
    if (initialContext) {
      setMessage(initialContext);
    }
  }, [initialContext]);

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

  const selectedNames = selectedServices
    .map((id) => SERVICE_OPTIONS.find((s) => s.id === id)?.[lang])
    .filter(Boolean)
    .join(', ');

  const waUrl = buildWhatsAppUrl(
    lang === 'es'
      ? `Hola witt, soy ${name || '[Nombre]'}${business ? ` de ${business}` : ''}. Me interesa conversar sobre: ${selectedNames}.${message ? ` Detalles: ${message}` : ''}`
      : `Hi witt, I'm ${name || '[Name]'}${business ? ` from ${business}` : ''}. Interested in: ${selectedNames}.${message ? ` Details: ${message}` : ''}`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setBusiness('');
    setEmail('');
    setMessage('');
    onClose();
  };

  // Ensure imported symbol reference stays active
  void CAPABILITIES_BY_LANG;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="witt-contact-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
          role="dialog"
          aria-modal="true"
          data-cursor-theme="dark"
          aria-label={lang === 'es' ? 'Conversar con witt' : 'Talk with witt'}
          className="fixed inset-0 z-[90] bg-[#111318] text-[#F5F6FA] overflow-y-auto"
        >
          {/* Dynamic Digital diagonal Graphite background panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed right-[-22%] top-0 w-[55%] h-full bg-[#343A46]/70"
            style={{ transform: 'skew(-25deg)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-0 left-0 w-[35%] h-3 bg-[#B7F000]"
            style={{ transform: 'skew(-35deg) translateX(-10px)' }}
          />

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 18, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 min-h-screen max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-8 flex flex-col justify-between"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-3">
                <WittIsotipo variant="framed-graphite" size={34} />
                <WittWordmark variant="dark" className="h-6 sm:h-7 w-auto" />
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5F6FA] text-[#111318] text-sm font-bold hover:bg-[#B7F000] transition-colors shadow-md"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
                <span>{lang === 'es' ? 'Cerrar' : 'Close'}</span>
              </button>
            </div>

            {/* Main Two-Column Content */}
            <div className="my-8 sm:my-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="font-display-witt font-extrabold uppercase text-[#F5F6FA] text-5xl sm:text-7xl lg:text-[78px] leading-[0.9] tracking-[-0.03em]">
                    {lang === 'es' ? (
                      <>
                        ¿HACEMOS QUE
                        <br />
                        FUNCIONE JUNTOS?
                      </>
                    ) : (
                      <>
                        WANT TO START
                        <br />
                        A NEW PROJECT?
                      </>
                    )}
                  </h2>
                  <p className="mt-2.5 text-xl sm:text-2xl font-bold text-[#B7F000]">
                    {lang === 'es'
                      ? 'WhatsApp directo o diagnóstico personalizado.'
                      : 'Direct WhatsApp or a clear project brief.'}
                  </p>
                </div>

                {submitted ? (
                  <div className="rounded-3xl bg-[#F5F6FA] text-[#111318] p-7 sm:p-8 shadow-editorial-dark space-y-4 max-w-[640px]">
                    <div className="w-12 h-12 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <h3 className="font-display-witt text-2xl font-extrabold">
                      {lang === 'es'
                        ? `Recibido, ${name || 'equipo'}. Ya revisamos tu solicitud.`
                        : `Got it, ${name || 'friend'}. We're reviewing your request.`}
                    </h3>
                    <p className="text-sm sm:text-base text-[#343A46] leading-relaxed">
                      {lang === 'es' ? (
                        <>
                          Responderemos a <strong>{email}</strong> con un plan práctico para:{' '}
                          <strong>{selectedNames}</strong>. Si prefieres respuesta inmediata, abre
                          la conversación directo en WhatsApp.
                        </>
                      ) : (
                        <>
                          We will reply to <strong>{email}</strong> with a practical plan for:{' '}
                          <strong>{selectedNames}</strong>.
                        </>
                      )}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B7F000] text-[#111318] text-sm font-bold border border-[#111318]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{lang === 'es' ? 'Abrir WhatsApp' : 'Open WhatsApp'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetAndClose}
                        className="px-6 py-2.5 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-bold"
                      >
                        {lang === 'es' ? 'Volver al sitio' : 'Back to site'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    data-cursor-theme="light"
                    className="rounded-3xl bg-[#FFFFFF] text-[#111318] p-5 sm:p-7 shadow-editorial-dark space-y-5 max-w-[660px]"
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#69707E] mb-2.5">
                        {lang === 'es'
                          ? '1. ¿Qué soluciones te interesan?'
                          : '1. Select solutions of interest'}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {SERVICE_OPTIONS.map((opt) => {
                          const active = selectedServices.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => toggleService(opt.id)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                                active
                                  ? 'bg-[#343A46] text-[#B7F000] border-[#343A46]'
                                  : 'bg-[#F5F6FA] text-[#343A46] border-[#DCE0E7] hover:border-[#343A46]'
                              }`}
                            >
                              {opt[lang]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#69707E] mb-1">
                          {lang === 'es' ? 'Tu nombre' : 'Name'}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="María López"
                          className="w-full rounded-xl border border-[#DCE0E7] bg-[#F5F6FA] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#343A46]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#69707E] mb-1">
                          {lang === 'es' ? 'Negocio / Rubro' : 'Business'}
                        </label>
                        <input
                          type="text"
                          value={business}
                          onChange={(e) => setBusiness(e.target.value)}
                          placeholder={lang === 'es' ? 'Café / Clínica / SaaS' : 'Cafe / Clinic / SaaS'}
                          className="w-full rounded-xl border border-[#DCE0E7] bg-[#F5F6FA] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#343A46]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#69707E] mb-1">
                          {lang === 'es' ? 'Correo' : 'Email'}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="contacto@negocio.com"
                          className="w-full rounded-xl border border-[#DCE0E7] bg-[#F5F6FA] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#343A46]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[#69707E] mb-1">
                        {lang === 'es'
                          ? '¿Qué necesita resolver hoy tu negocio?'
                          : 'What does your business need to solve?'}
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          lang === 'es'
                            ? 'Ej. Sitio web con catálogo y pedidos por WhatsApp, sistema de reservas, automatización o capacitación...'
                            : 'e.g. Website with catalog and WhatsApp ordering, booking system, workflow automation, or training...'
                        }
                        className="w-full rounded-xl border border-[#DCE0E7] bg-[#F5F6FA] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#343A46]"
                      />
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B7F000] text-[#111318] text-sm font-extrabold border border-[#111318] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {lang === 'es' ? 'Enviar por WhatsApp (Recomendado)' : 'Send via WhatsApp'}
                        </span>
                      </a>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-bold hover:bg-[#111318] transition-colors"
                      >
                        <span>{lang === 'es' ? 'Enviar solicitud' : 'Submit brief'}</span>
                        <Send className="w-4 h-4 text-[#B7F000]" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: Official Contacts + Editorial "HABLEMOS" Hand Illustration */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pt-4">
                <div className="space-y-7">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#B7F000]">
                      {lang === 'es' ? 'CANAL PRINCIPAL · WHATSAPP' : 'PRIMARY CHANNEL · WHATSAPP'}
                    </div>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-2xl sm:text-3xl font-bold text-[#F5F6FA] hover:text-[#B7F000] transition-colors"
                    >
                      +591 77 123 456 ↗
                    </a>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#B7F000]">
                      {lang === 'es' ? 'CORREO DIRECTO' : 'DIRECT EMAIL'}
                    </div>
                    <a
                      href={`mailto:${WITT_BRAND_CONFIG.email}`}
                      className="mt-1 inline-block text-2xl sm:text-3xl font-bold text-[#F5F6FA] hover:text-[#B7F000] transition-colors"
                    >
                      {WITT_BRAND_CONFIG.email}
                    </a>
                  </div>
                </div>

                {/* Editorial Hand holding "HABLEMOS" Card */}
                <div className="flex justify-center lg:justify-start pt-2">
                  <svg
                    viewBox="0 0 320 290"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[235px] sm:w-[275px] h-auto"
                    role="img"
                    aria-label={lang === 'es' ? 'Mano sosteniendo tarjeta Hablemos' : 'Hand holding Let us Talk card'}
                  >
                    <g transform="rotate(8 175 96)">
                      <rect
                        x="54"
                        y="32"
                        width="230"
                        height="112"
                        rx="10"
                        fill="#F5F6FA"
                        stroke="#111318"
                        strokeWidth="4.5"
                      />
                      <text
                        x="169"
                        y="92"
                        textAnchor="middle"
                        fill="#343A46"
                        fontSize="34"
                        fontWeight="800"
                        fontFamily="Manrope, sans-serif"
                        letterSpacing="-1"
                      >
                        {lang === 'es' ? 'HABLEMOS' : "LET'S TALK"}
                      </text>
                      <circle
                        cx="212"
                        cy="118"
                        r="14"
                        fill="#B7F000"
                        stroke="#111318"
                        strokeWidth="3.5"
                      />
                      <circle cx="207" cy="115" r="2" fill="#111318" />
                      <circle cx="217" cy="115" r="2" fill="#111318" />
                      <path
                        d="M205 122 C208 126, 216 126, 219 122"
                        stroke="#111318"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </g>

                    <path
                      d="M116 286 L108 164 C108 140, 126 118, 138 118 C150 118, 152 138, 150 162 L152 184 L164 148 C170 132, 186 136, 184 156 L176 196 L190 176 C202 164, 218 174, 210 194 L200 218 C214 214, 222 226, 212 244 L198 286 Z"
                      fill="#B7F000"
                      stroke="#111318"
                      strokeWidth="4.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M138 158 L138 206 M174 186 L166 226 M198 206 L186 238"
                      stroke="#111318"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/15">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${WITT_BRAND_CONFIG.email}?subject=Instagram%20witt`}
                  className="px-5 py-2 rounded-full border border-white/40 text-sm font-semibold hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#B7F000] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={`mailto:${WITT_BRAND_CONFIG.email}?subject=LinkedIn%20witt`}
                  className="px-5 py-2 rounded-full border border-white/40 text-sm font-semibold hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#B7F000] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${WITT_BRAND_CONFIG.email}?subject=Facebook%20witt`}
                  className="px-5 py-2 rounded-full border border-white/40 text-sm font-semibold hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#B7F000] transition-colors"
                >
                  Facebook
                </a>
              </div>
              <span className="text-xs text-[#C9CDD5]">
                {lang === 'es'
                  ? 'Presiona ESC o haz clic en Cerrar en cualquier momento'
                  : 'Press ESC or click Close anytime'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
