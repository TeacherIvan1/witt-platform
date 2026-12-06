import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { DynamicWittCursor } from './components/DynamicWittCursor';
import { Preloader } from './components/Preloader';
import { WittNavbar } from './components/WittNavbar';
import { FeedbackTab } from './components/FeedbackTab';
import { HomeHeroSection } from './components/HomeHeroSection';
import { CurvedArchMarquee } from './components/CurvedArchMarquee';
import { ManifestoScrubSection } from './components/ManifestoScrubSection';
import { PortfolioMarqueeStrip } from './components/PortfolioMarqueeStrip';
import { ProjectGridSection } from './components/ProjectGridSection';
import { ServicesJourneySection } from './components/ServicesJourneySection';
import { TestimonialDeckSection } from './components/TestimonialDeckSection';
import { ChatFaqSection } from './components/ChatFaqSection';
import { WorkPage } from './components/WorkPage';
import { WittHero } from './components/WittHero';
import { WittStoryAndPillars } from './components/WittStoryAndPillars';
import { WittTeamSection } from './components/WittTeamSection';
import { BehindTheWorkSection } from './components/BehindTheWorkSection';
import { WittPrinciplesSection } from './components/WittPrinciplesSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactAndWhatsAppModal } from './components/ContactAndWhatsAppModal';
import { WittFooter } from './components/WittFooter';
import { initAnalytics, trackPageView } from './lib/analytics';
import { WITT_EASE } from './lib/motion';
import { useRouteSeo } from './lib/seo';
import type { Lang, PageRoute, ServiceId } from './types/wittBrand';

function parseHashRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  if (clean === 'work' || clean.startsWith('work/')) return 'work';
  if (clean === 'about' || clean.startsWith('about/')) return 'about';
  return 'home';
}

function getInitialPreloaderState(): boolean {
  try {
    return sessionStorage.getItem('witt_preloader_done') !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute(window.location.hash));
  const [preloaderVisible, setPreloaderVisible] = useState<boolean>(getInitialPreloaderState);
  const [talkOpen, setTalkOpen] = useState(false);
  const [talkService, setTalkService] = useState<ServiceId | undefined>(undefined);
  const [talkContext, setTalkContext] = useState<string | undefined>(undefined);
  const [talkFounderId, setTalkFounderId] = useState<string | undefined>(undefined);

  const seoMeta = useRouteSeo(route, lang);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const path = route === 'home' ? '/' : `/${route}`;
    trackPageView(path, seoMeta.title);
  }, [route, seoMeta.title]);

  useEffect(() => {
    const syncFromHash = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavigate = useCallback((next: PageRoute) => {
    const targetHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleCompletePreloader = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  const handleOpenTalk = useCallback(
    (options?: { service?: ServiceId; context?: string; founderId?: string }) => {
      setTalkService(options?.service);
      setTalkContext(options?.context);
      setTalkFounderId(options?.founderId);
      setTalkOpen(true);
    },
    []
  );

  const handleCloseTalk = useCallback(() => {
    setTalkOpen(false);
  }, []);

  const founderContext = (founder: string) =>
    lang === 'es'
      ? `Hola ${founder} y equipo de witt: me gustaría conversar sobre una solución digital.`
      : `Hi ${founder} & witt team: I'd like to discuss a digital solution.`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F6FA] text-[#343A46] relative overflow-x-clip">
        <DynamicWittCursor lang={lang} />

        <Preloader visible={preloaderVisible} lang={lang} onComplete={handleCompletePreloader} />

        <WittNavbar
          route={route}
          onNavigate={handleNavigate}
          lang={lang}
          onToggleLang={setLang}
          onOpenTalk={() => handleOpenTalk()}
        />

        <FeedbackTab lang={lang} />

        <main>
          <AnimatePresence mode="wait">
            {route === 'home' && (
              <motion.div
                key="route-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: WITT_EASE }}
              >
                <HomeHeroSection
                  lang={lang}
                  onOpenTalk={() => handleOpenTalk()}
                  onNavigate={handleNavigate}
                />
                <CurvedArchMarquee lang={lang} />
                <ManifestoScrubSection lang={lang} />
                <PortfolioMarqueeStrip lang={lang} onNavigate={handleNavigate} />
                <ProjectGridSection
                  lang={lang}
                  onNavigate={handleNavigate}
                  onOpenTalkWithService={(service, context) =>
                    handleOpenTalk({ service, context })
                  }
                />
                <ServicesJourneySection
                  lang={lang}
                  onOpenTalkWithService={(service, context) =>
                    handleOpenTalk({ service, context })
                  }
                />
                <TestimonialDeckSection lang={lang} />
                <WittTeamSection
                  lang={lang}
                  onSelectFounderTalk={(founder, founderId) =>
                    handleOpenTalk({ context: founderContext(founder), founderId })
                  }
                />
                <ChatFaqSection lang={lang} onOpenTalk={() => handleOpenTalk()} />
              </motion.div>
            )}

            {route === 'work' && (
              <motion.div
                key="route-work"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: WITT_EASE }}
              >
                <WorkPage
                  lang={lang}
                  onOpenTalkWithService={(service, context) =>
                    handleOpenTalk({ service, context })
                  }
                />
                <CapabilitiesSection
                  lang={lang}
                  onOpenTalkWithService={(service) => handleOpenTalk({ service })}
                />
              </motion.div>
            )}

            {route === 'about' && (
              <motion.div
                key="route-about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: WITT_EASE }}
              >
                <WittHero lang={lang} onOpenTalk={() => handleOpenTalk()} />
                <WittStoryAndPillars
                  lang={lang}
                  onOpenTalkWithContext={(context) => handleOpenTalk({ context })}
                />
                <WittTeamSection
                  lang={lang}
                  onSelectFounderTalk={(founder, founderId) =>
                    handleOpenTalk({ context: founderContext(founder), founderId })
                  }
                />
                <BehindTheWorkSection lang={lang} />
                <WittPrinciplesSection lang={lang} />
                <CapabilitiesSection
                  lang={lang}
                  onOpenTalkWithService={(service) => handleOpenTalk({ service })}
                />
                <ChatFaqSection lang={lang} onOpenTalk={() => handleOpenTalk()} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <WittFooter lang={lang} onOpenTalk={() => handleOpenTalk()} onNavigate={handleNavigate} />

        <ContactAndWhatsAppModal
          open={talkOpen}
          lang={lang}
          initialService={talkService}
          initialContext={talkContext}
          initialFounderId={talkFounderId}
          onClose={handleCloseTalk}
        />
      </div>
    </MotionConfig>
  );
}
