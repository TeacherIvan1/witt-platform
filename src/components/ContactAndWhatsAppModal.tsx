import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Send, MessageCircle, AlertCircle, Loader2, Mail } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CAPABILITIES_BY_LANG,
  WITT_BRAND_CONFIG,
  WITT_WHATSAPP_CONTACTS,
} from '../data/wittBrandData';
import { trackEvent } from '../lib/analytics';
import type { Lang, PageRoute, ServiceId, WhatsAppContact } from '../types/wittBrand';
import { WittIsotipo, WittWordmark } from './WittLogo';

interface ContactAndWhatsAppModalProps {
  open: boolean;
  lang: Lang;
  initialService?: ServiceId;
  initialContext?: string;
  initialFounderId?: string;
  onClose: () => void;
  onNavigate: (next: PageRoute) => void;
}

const SERVICE_OPTIONS: { id: ServiceId; es: string; en: string }[] = [
  { id: 'web-dev', es: 'Sitio Web', en: 'Website' },
  { id: 'catalogs-menus', es: 'Catálogo / Menú QR', en: 'Catalog / QR Menu' },
  { id: 'booking-scheduling', es: 'Reservas y Citas', en: 'Booking & Scheduling' },
  { id: 'automation', es: 'Automatización', en: 'Automation' },
  { id: 'saas', es: 'Sistemas a Medida', en: 'Custom Systems' },
  { id: 'training', es: 'Capacitación', en: 'Team Training' },
  { id: 'support', es: 'Soporte y Mantenimiento', en: 'Support & Maintenance' },
  { id: 'brand-growth', es: 'Marca, Google y Publicidad', en: 'Brand, Google & Ads' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_MS = 30_000;

export function ContactAndWhatsAppModal({
  open,
  lang,
  initialService,
  initialContext,
  initialFounderId,
  onClose,
  onNavigate,
}: ContactAndWhatsAppModalProps) {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(
    initialService ? [initialService] : ['web-dev']
  );
  const [selectedContactId, setSelectedContactId] = useState<WhatsAppContact['id']>('majo');
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);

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
    if (
      initialFounderId &&
      WITT_WHATSAPP_CONTACTS.some((c) => c.id === initialFounderId)
    ) {
      setSelectedContactId(initialFounderId as WhatsAppContact['id']);
    }
  }, [initialFounderId]);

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

  const activeContact =
    WITT_WHATSAPP_CONTACTS.find((c) => c.id === selectedContactId) ??
    WITT_WHATSAPP_CONTACTS[0];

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

  const waMessage =
    lang === 'es'
      ? `Hola ${activeContact.name.split(' ')[0]} y equipo witt, soy ${name || '[Nombre]'}${business ? ` de ${business}` : ''}. Me interesa conversar sobre: ${selectedNames}.${message ? ` Detalles: ${message}` : ''}`
      : `Hi ${activeContact.name.split(' ')[0]} & witt team, I'm ${name || '[Name]'}${business ? ` from ${business}` : ''}. Interested in: ${selectedNames}.${message ? ` Details: ${message}` : ''}`;

  const waUrl = buildWhatsAppUrl(waMessage, activeContact.digits);

  const mailtoUrl = `mailto:${WITT_BRAND_CONFIG.email}?subject=${encodeURIComponent(
    lang === 'es'
      ? `Consulta witt: ${selectedNames}`
      : `witt project brief: ${selectedNames}`
  )}&body=${encodeURIComponent(
    `Nombre: ${name}\nNegocio: ${business}\nCorreo: ${email}\nSoluciones: ${selectedNames}\n\nDetalle:\n${message}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Honeypot check: silently absorb bot submissions without error or relay calls
    if (honeypot.trim().length > 0) {
      setStatus('success');
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAt < RATE_LIMIT_MS) {
      setStatus('error');
      setErrorMsg(
        lang === 'es'
          ? 'Ya recibimos una solicitud reciente. Espera unos segundos o escríbenos directo por WhatsApp.'
          : 'You recently submitted a brief. Please wait a few seconds or message us directly on WhatsApp.'
      );
      return;
    }

    if (name.trim().length < 2) {
      setStatus('error');
      setErrorMsg(
        lang === 'es'
          ? 'Por favor ingresa tu nombre (mínimo 2 caracteres).'
          : 'Please enter your name (at least 2 characters).'
      );
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus('error');
      setErrorMsg(
        lang === 'es'
          ? 'Por favor ingresa un correo electrónico válido.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    if (message.trim().length < 8) {
      setStatus('error');
      setErrorMsg(
        lang === 'es'
          ? 'Cuéntanos brevemente qué necesita tu negocio (mínimo 8 caracteres).'
          : 'Please add a short description of what you need (at least 8 characters).'
      );
      return;
    }

    if (!privacyAccepted) {
      setStatus('error');
      setErrorMsg(
        lang === 'es'
          ? 'Debes leer y aceptar la Política de Privacidad antes de enviar tu solicitud.'
          : 'Please accept the Privacy Policy before submitting your inquiry.'
      );
      return;
    }

    setStatus('submitting');
    try {
      if (WITT_BRAND_CONFIG.contactEndpoint) {
        const res = await fetch(WITT_BRAND_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            business: business.trim(),
            phone: phone.trim(),
            email: email.trim(),
            services: selectedNames,
            preferredContact: activeContact.name,
            message: message.trim(),
            privacyAccepted: true,
            source: WITT_BRAND_CONFIG.siteUrl,
          }),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
      }

      setLastSubmittedAt(now);
      setStatus('success');
      trackEvent('lead_submit', {
        contact: activeContact.name,
        has_endpoint: Boolean(WITT_BRAND_CONFIG.contactEndpoint),
      });
    } catch {
      setStatus('error');
      setErrorMsg(
        lang === 'es'
          ? 'No pudimos enviar automáticamente al servidor. Usa WhatsApp o Correo directo para respuesta inmediata.'
          : 'Could not reach the relay endpoint right now. Please launch WhatsApp or direct email below.'
      );
    }
  };

  const resetAndClose = () => {
    setStatus('idle');
    setErrorMsg('');
    setName('');
    setBusiness('');
    setPhone('');
    setEmail('');
    setMessage('');
    setPrivacyAccepted(false);
    setHoneypot('');
    onClose();
  };

  void CAPABILITIES_BY_LANG;

  const verifiedSocials = [
    { label: 'Instagram', url: WITT_BRAND_CONFIG.social.instagram },
    { label: 'LinkedIn', url: WITT_BRAND_CONFIG.social.linkedin },
    { label: 'Facebook', url: WITT_BRAND_CONFIG.social.facebook },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url));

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
                      ? 'WhatsApp directo con fundadores o diagnóstico personalizado.'
                      : 'Direct founder WhatsApp or a clear project brief.'}
                  </p>
                </div>

                {status === 'success' ? (
                  <div
                    data-cursor-theme="light"
                    className="rounded-3xl bg-[#F5F6FA] text-[#111318] p-7 sm:p-8 shadow-editorial-dark space-y-4 max-w-[660px]"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#B7F000] text-[#111318] flex items-center justify-center">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <h3 className="font-display-witt text-2xl font-extrabold">
                      {lang === 'es'
                        ? `Listo, ${name || 'equipo'}. Preparamos tu solicitud.`
                        : `Ready, ${name || 'friend'}. Your brief is prepared.`}
                    </h3>
                    <p className="text-sm sm:text-base text-[#343A46] leading-relaxed">
                      {WITT_BRAND_CONFIG.contactEndpoint ? (
                        lang === 'es' ? (
                          <>
                            Enviamos tu consulta sobre <strong>{selectedNames}</strong> y
                            responderemos a <strong>{email}</strong>. Si prefieres respuesta
                            inmediata, abre el chat con {activeContact.name} por WhatsApp.
                          </>
                        ) : (
                          <>
                            We delivered your inquiry for <strong>{selectedNames}</strong> and will
                            reply to <strong>{email}</strong>. For instant reply, open WhatsApp
                            with {activeContact.name}.
                          </>
                        )
                      ) : lang === 'es' ? (
                        <>
                          Resumen listo para <strong>{selectedNames}</strong> ({email}). Haz clic
                          abajo para enviarlo directo a <strong>{activeContact.name}</strong> por
                          WhatsApp o mediante tu cliente de correo a{' '}
                          <strong>{WITT_BRAND_CONFIG.email}</strong>.
                        </>
                      ) : (
                        <>
                          Summary ready for <strong>{selectedNames}</strong> ({email}). Click below
                          to launch WhatsApp with <strong>{activeContact.name}</strong> or send via
                          email to <strong>{WITT_BRAND_CONFIG.email}</strong>.
                        </>
                      )}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            contact: activeContact.name,
                            source: 'contact_modal_success',
                          })
                        }
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B7F000] text-[#111318] text-sm font-bold border border-[#111318]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {lang === 'es'
                            ? `WhatsApp · ${activeContact.name.split(' ')[0]}`
                            : `WhatsApp · ${activeContact.name.split(' ')[0]}`}
                        </span>
                      </a>
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFFFF] text-[#111318] text-sm font-bold border border-[#DCE0E7]"
                      >
                        <Mail className="w-4 h-4" />
                        <span>{WITT_BRAND_CONFIG.email}</span>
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
                    noValidate
                    data-cursor-theme="light"
                    className="rounded-3xl bg-[#FFFFFF] text-[#111318] p-5 sm:p-7 shadow-editorial-dark space-y-5 max-w-[660px]"
                  >
                    {/* Anti-bot honeypot */}
                    <input
                      type="text"
                      name="company_website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="sr-only"
                    />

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

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#69707E] mb-2">
                        {lang === 'es'
                          ? '2. Elige con quién conversar por WhatsApp'
                          : '2. Choose founder WhatsApp contact'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {WITT_WHATSAPP_CONTACTS.map((contact) => {
                          const active = contact.id === activeContact.id;
                          return (
                            <button
                              key={contact.id}
                              type="button"
                              onClick={() => setSelectedContactId(contact.id)}
                              className={`text-left px-3.5 py-2.5 rounded-xl border transition-all ${
                                active
                                  ? 'bg-[#B7F000] text-[#111318] border-[#111318] shadow-sm'
                                  : 'bg-[#F5F6FA] text-[#343A46] border-[#DCE0E7] hover:border-[#343A46]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                                <span>{contact.name}</span>
                                <span className="tabular-nums">{contact.display}</span>
                              </div>
                              <div className="text-[11px] opacity-85 mt-0.5 truncate">
                                {contact.roleShort[lang]}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                          {lang === 'es' ? 'Empresa / Negocio' : 'Company / Business'}
                        </label>
                        <input
                          type="text"
                          value={business}
                          onChange={(e) => setBusiness(e.target.value)}
                          placeholder={lang === 'es' ? 'Café / Clínica / Empresa' : 'Cafe / Clinic / Company'}
                          className="w-full rounded-xl border border-[#DCE0E7] bg-[#F5F6FA] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#343A46]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#69707E] mb-1">
                          {lang === 'es' ? 'Teléfono / WhatsApp' : 'Phone / WhatsApp'}
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+591 7XXXXXXX"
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

                    {/* Mandatory Privacy Consent Checkbox */}
                    <label className="flex items-start gap-2.5 rounded-xl bg-[#F5F6FA] border border-[#DCE0E7] p-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="privacy_consent"
                        required
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#343A46] rounded border-[#343A46] shrink-0"
                      />
                      <span className="text-xs text-[#343A46] leading-snug">
                        {lang === 'es' ? (
                          <>
                            He leído y acepto la{' '}
                            <a
                              href="#/politica-de-privacidad"
                              onClick={(e) => {
                                e.preventDefault();
                                resetAndClose();
                                onNavigate('privacy');
                              }}
                              className="font-bold text-[#111318] underline underline-offset-2 hover:text-[#343A46]"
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
                                resetAndClose();
                                onNavigate('privacy');
                              }}
                              className="font-bold text-[#111318] underline underline-offset-2 hover:text-[#343A46]"
                            >
                              Privacy Policy
                            </a>{' '}
                            and authorize the processing of my data to receive information or be
                            contacted regarding software solutions.
                          </>
                        )}
                      </span>
                    </label>

                    {status === 'error' && errorMsg && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl bg-[#343A46] text-[#F5F6FA] px-4 py-3 text-xs font-medium"
                      >
                        <AlertCircle className="w-4 h-4 text-[#B7F000] shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            contact: activeContact.name,
                            source: 'contact_modal_primary',
                          })
                        }
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B7F000] text-[#111318] text-sm font-extrabold border border-[#111318] shadow-ink hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {lang === 'es'
                            ? `Enviar a ${activeContact.name.split(' ')[0]} por WhatsApp`
                            : `WhatsApp ${activeContact.name.split(' ')[0]}`}
                        </span>
                      </a>

                      <button
                        type="submit"
                        disabled={status === 'submitting' || !privacyAccepted}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#343A46] text-[#F5F6FA] text-sm font-bold hover:bg-[#111318] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {status === 'submitting' ? (
                          <Loader2 className="w-4 h-4 text-[#B7F000] animate-spin" />
                        ) : (
                          <Send className="w-4 h-4 text-[#B7F000]" />
                        )}
                        <span>
                          {status === 'submitting'
                            ? lang === 'es'
                              ? 'Enviando...'
                              : 'Sending...'
                            : lang === 'es'
                              ? 'Enviar consulta'
                              : 'Send inquiry'}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: All 4 Real WhatsApp Contacts + Direct Email + Editorial Illustration */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pt-2">
                <div className="space-y-6">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#B7F000] mb-3">
                      {lang === 'es' ? 'WHATSAPP DIRECTO · FUNDADORES' : 'DIRECT WHATSAPP · FOUNDERS'}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                      {WITT_WHATSAPP_CONTACTS.map((contact) => {
                        const directUrl = buildWhatsAppUrl(
                          lang === 'es'
                            ? `Hola ${contact.name.split(' ')[0]}, vi wittdev.com y quiero consultar sobre una solución digital.`
                            : `Hi ${contact.name.split(' ')[0]}, I visited wittdev.com and would like to inquire about a digital solution.`,
                          contact.digits
                        );
                        return (
                          <li key={contact.id}>
                            <a
                              href={directUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackEvent('whatsapp_click', {
                                  contact: contact.name,
                                  source: 'contact_modal_directory',
                                })
                              }
                              className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#1C2029] border border-white/10 hover:border-[#B7F000] transition-colors group"
                            >
                              <div>
                                <div className="text-sm font-extrabold text-[#FFFFFF] group-hover:text-[#B7F000] transition-colors">
                                  {contact.name}
                                </div>
                                <div className="text-[11px] text-[#C9CDD5]">
                                  {contact.roleShort[lang]}
                                </div>
                              </div>
                              <span className="text-sm font-bold text-[#B7F000] tabular-nums shrink-0">
                                {contact.display} ↗
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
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
                <div className="flex justify-center lg:justify-start pt-1">
                  <svg
                    viewBox="0 0 320 290"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[215px] sm:w-[245px] h-auto"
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
                {verifiedSocials.length > 0 ? (
                  verifiedSocials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full border border-white/40 text-sm font-semibold hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#B7F000] transition-colors"
                    >
                      {soc.label} ↗
                    </a>
                  ))
                ) : (
                  <a
                    href={`mailto:${WITT_BRAND_CONFIG.foundersEmail}`}
                    className="px-5 py-2 rounded-full border border-white/40 text-sm font-semibold hover:bg-[#B7F000] hover:text-[#111318] hover:border-[#B7F000] transition-colors"
                  >
                    {WITT_BRAND_CONFIG.foundersEmail}
                  </a>
                )}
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
