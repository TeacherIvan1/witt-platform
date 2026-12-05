import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { WittNavbar } from './components/WittNavbar';
import { FeedbackTab } from './components/FeedbackTab';
import { WittHero } from './components/WittHero';
import { WittStoryAndPillars } from './components/WittStoryAndPillars';
import { WittTeamSection } from './components/WittTeamSection';
import { BehindTheWorkSection } from './components/BehindTheWorkSection';
import { WittPrinciplesSection } from './components/WittPrinciplesSection';
import { CapabilitiesAndFaqSection } from './components/CapabilitiesAndFaqSection';
import { ContactAndWhatsAppModal } from './components/ContactAndWhatsAppModal';
import { WittFooter } from './components/WittFooter';
import type { Lang, ServiceId } from './types/wittBrand';

export default function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [talkOpen, setTalkOpen] = useState(false);
  const [talkService, setTalkService] = useState<ServiceId | undefined>(undefined);
  const [talkContext, setTalkContext] = useState<string | undefined>(undefined);

  const handleCompletePreloader = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  const handleOpenTalk = useCallback(
    (options?: { service?: ServiceId; context?: string }) => {
      setTalkService(options?.service);
      setTalkContext(options?.context);
      setTalkOpen(true);
    },
    []
  );

  const handleCloseTalk = useCallback(() => {
    setTalkOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F6FA] text-[#343A46] relative overflow-x-clip">
        <Preloader visible={preloaderVisible} lang={lang} onComplete={handleCompletePreloader} />

        <WittNavbar
          lang={lang}
          onToggleLang={setLang}
          onOpenTalk={() => handleOpenTalk()}
        />

        <FeedbackTab lang={lang} />

        <main>
          <WittHero lang={lang} onOpenTalk={() => handleOpenTalk()} />
          <WittStoryAndPillars
            lang={lang}
            onOpenTalkWithContext={(context) => handleOpenTalk({ context })}
          />
          <WittTeamSection
            lang={lang}
            onSelectFounderTalk={(founder) =>
              handleOpenTalk({
                context:
                  lang === 'es'
                    ? `Hola ${founder} y equipo de witt: me gustaría conversar sobre una solución digital.`
                    : `Hi ${founder} & witt team: I'd like to discuss a digital solution.`,
              })
            }
          />
          <BehindTheWorkSection lang={lang} />
          <WittPrinciplesSection lang={lang} />
          <CapabilitiesAndFaqSection
            lang={lang}
            onOpenTalkWithService={(service) => handleOpenTalk({ service })}
          />
        </main>

        <WittFooter lang={lang} onOpenTalk={() => handleOpenTalk()} />

        <ContactAndWhatsAppModal
          open={talkOpen}
          lang={lang}
          initialService={talkService}
          initialContext={talkContext}
          onClose={handleCloseTalk}
        />
      </div>
    </MotionConfig>
  );
}
