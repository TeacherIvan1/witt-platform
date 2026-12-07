import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, X, Check, ArrowUpRight } from 'lucide-react';
import { WittIsotipo } from './WittLogo';
import { buildWhatsAppUrl, WITT_BRAND_CONFIG } from '../data/wittBrandData';
import { trackEvent } from '../lib/analytics';
import { WITT_EASE } from '../lib/motion';
import type { Lang, PageRoute } from '../types/wittBrand';

interface FeedbackTabProps {
  lang: Lang;
  onNavigate: (next: PageRoute) => void;
}

export function FeedbackTab({ lang, onNavigate }: FeedbackTabProps) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState<number | null>(5);
  const [note, setNote] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }
    if (!privacyAccepted || note.trim().length < 4) return;

    trackEvent('feedback_note_submit', { rating: rating ?? 0 });
    setSubmitted(true);
    window.setTimeout(() => {
      setOpen(false);
      window.setTimeout(() => {
        setSubmitted(false);
        setNote('');
        setPrivacyAccepted(false);
      }, 300);
    }, 1600);
  };

  const quickWaUrl = buildWhatsAppUrl(
    lang === 'es'
      ? `Hola Majo y equipo witt, vi wittdev.com y quiero consultar sobre una solución digital.${note.trim() ? ` Comentario: ${note.trim()}` : ''}`
      : `Hi Majo & witt team, I visited wittdev.com and would like to inquire about a digital solution.${note.trim() ? ` Note: ${note.trim()}` : ''}`
  );

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        whileHover={{ x: -3 }}
        transition={{ duration: 0.2, ease: WITT_EASE }}
        data-cursor-theme="dark"
        data-cursor="pointer"
        aria-label={lang === 'es' ? 'Abrir panel rápido' : 'Open quick panel'}
        className="fixed right-0 bottom-20 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-30 flex flex-col items-center justify-center gap-1.5 sm:gap-2 bg-[#111318] text-[#F5F6FA] hover:bg-[#343A46] transition-colors py-2.5 sm:py-3.5 px-2 sm:px-2.5 rounded-l-xl border border-r-0 border-[#343A46] shadow-lg"
      >
        <WittIsotipo variant="framed-graphite" size={22} />
        <span
          className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B7F000]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {lang === 'es' ? 'Opinión' : 'Feedback'}
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            data-cursor-theme="light"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.25, ease: WITT_EASE }}
            className="fixed right-4 top-1/2 -translate-y-1/2 z-50 w-[305px] sm:w-[335px] bg-[#FFFFFF] border border-[#DCE0E7] rounded-2xl p-5 shadow-editorial-dark text-[#343A46]"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#343A46]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                  {lang === 'es' ? 'Contacto y opinión' : 'Quick Feedback'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
                className="w-7 h-7 rounded-full border border-[#DCE0E7] flex items-center justify-center hover:bg-[#343A46] hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-5 text-center space-y-2.5">
                <div className="w-10 h-10 rounded-full bg-[#B7F000] text-[#111318] mx-auto flex items-center justify-center">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <p className="font-bold text-sm text-[#111318]">
                  {lang === 'es' ? '¡Gracias por tu comentario!' : 'Received — thank you!'}
                </p>
                <p className="text-xs text-[#69707E]">
                  {lang === 'es'
                    ? `También puedes enviarlo directo por WhatsApp (${WITT_BRAND_CONFIG.whatsappDisplay}).`
                    : `You can also send it directly on WhatsApp (${WITT_BRAND_CONFIG.whatsappDisplay}).`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      contact: 'Majo Iriarte',
                      source: 'feedback_tab',
                    })
                  }
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#B7F000] text-[#111318] text-xs font-bold hover:brightness-95 transition-all"
                >
                  <span>
                    {lang === 'es' ? 'Escribir directo por WhatsApp' : 'Chat directly on WhatsApp'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-[#DCE0E7]">
                  <input
                    type="text"
                    name="website_url"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only"
                  />
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setRating(num)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                          rating === num
                            ? 'bg-[#343A46] text-[#B7F000] border-[#343A46]'
                            : 'bg-[#F5F6FA] text-[#343A46] border-[#DCE0E7] hover:border-[#343A46]'
                        }`}
                      >
                        {num}★
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    required
                    minLength={4}
                    placeholder={
                      lang === 'es'
                        ? 'Cuéntanos qué solución digital necesita tu negocio...'
                        : 'Tell us what digital solution your business needs...'
                    }
                    className="w-full rounded-xl border border-[#DCE0E7] bg-[#F5F6FA] px-3 py-2 text-xs text-[#111318] placeholder:text-[#69707E] focus:outline-none focus:border-[#343A46]"
                  />

                  <label className="flex items-start gap-2 text-[11px] text-[#343A46] leading-tight cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="feedback_privacy_consent"
                      required
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-0.5 w-3.5 h-3.5 accent-[#343A46] rounded border-[#343A46] shrink-0"
                    />
                    <span>
                      {lang === 'es' ? (
                        <>
                          He leído y acepto la{' '}
                          <a
                            href="#/politica-de-privacidad"
                            onClick={(e) => {
                              e.preventDefault();
                              setOpen(false);
                              onNavigate('privacy');
                            }}
                            className="font-bold text-[#111318] underline"
                          >
                            Política de Privacidad
                          </a>{' '}
                          y autorizo el tratamiento de mis datos para recibir información o ser
                          contactado respecto a soluciones de software.
                        </>
                      ) : (
                        <>
                          I have read and accept the{' '}
                          <a
                            href="#/politica-de-privacidad"
                            onClick={(e) => {
                              e.preventDefault();
                              setOpen(false);
                              onNavigate('privacy');
                            }}
                            className="font-bold text-[#111318] underline"
                          >
                            Privacy Policy
                          </a>{' '}
                          and authorize data processing to be contacted about software solutions.
                        </>
                      )}
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={!privacyAccepted}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#111318] text-[#F5F6FA] text-xs font-semibold hover:bg-[#343A46] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{lang === 'es' ? 'Enviar comentario' : 'Send note'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
