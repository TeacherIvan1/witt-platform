import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, X, Check } from 'lucide-react';
import { SparkKnotEmblem } from './WittBrandMarks';

export function FeedbackTab() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState<number | null>(5);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      setOpen(false);
      window.setTimeout(() => {
        setSubmitted(false);
        setNote('');
      }, 300);
    }, 1400);
  };

  return (
    <>
      {/* Vertical Right-Edge Tab styled in Carbon Ink + Acid Lime */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir panel de comentarios de witt"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center justify-center gap-2 bg-[#141413] text-[#F6F4EE] hover:bg-[#1A4BFF] transition-colors py-4 px-2.5 rounded-l-xl border-2 border-r-0 border-[#141413] shadow-lg"
      >
        <SparkKnotEmblem size={20} />
        <span
          className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#C8F53B]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Opinión
        </span>
      </button>

      {/* Slide-out Feedback Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 top-1/2 -translate-y-1/2 z-50 w-[300px] sm:w-[330px] bg-[#F6F4EE] border-2 border-[#141413] rounded-2xl p-5 shadow-ink-lg"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#1A4BFF]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#141413]">
                  Comentario rápido
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar comentarios"
                className="w-7 h-7 rounded-full border border-[#141413]/30 flex items-center justify-center hover:bg-[#141413] hover:text-[#F6F4EE] transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#C8F53B] text-[#141413] border-2 border-[#141413] mx-auto flex items-center justify-center">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <p className="font-bold text-sm">¡Recibido, gracias!</p>
                <p className="text-xs text-[#4B4A45]">
                  Los cuatro fundadores de witt leemos cada mensaje directamente.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <p className="text-xs text-[#4B4A45] leading-relaxed">
                  ¿Algo llamó tu atención o quieres retar nuestro enfoque? Déjanos una nota rápida.
                </p>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border-[1.5px] transition-colors ${
                        rating === num
                          ? 'bg-[#C8F53B] text-[#141413] border-[#141413]'
                          : 'bg-white text-[#141413] border-[#D4CFC3] hover:border-[#141413]'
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
                  placeholder="Cuéntanos qué estás construyendo o qué mejorarías..."
                  className="w-full rounded-xl border-[1.5px] border-[#141413]/30 bg-white px-3 py-2 text-xs text-[#141413] placeholder:text-[#4B4A45]/70 focus:outline-none focus:border-[#1A4BFF]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#141413] text-[#F6F4EE] text-xs font-bold hover:bg-[#1A4BFF] transition-colors"
                >
                  <span>Enviar comentario</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
