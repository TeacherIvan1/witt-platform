import { HeroSection } from '../components/HeroSection';
import { StorySections } from '../components/StorySections';
import { TeamSection } from '../components/TeamSection';
import { BehindTheWorkStrip } from '../components/BehindTheWorkStrip';
import { OfficeRulesSection } from '../components/OfficeRulesSection';
import { CapabilitiesSection } from '../components/CapabilitiesSection';
import { ClosingFooter } from '../components/ClosingFooter';
import type { PageRoute, ServiceId } from '../types/witt';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenTalk: (options?: { service?: ServiceId; founder?: string }) => void;
}

export function AboutPage({ onNavigate, onOpenTalk }: AboutPageProps) {
  return (
    <main>
      <HeroSection onOpenTalk={() => onOpenTalk()} />
      <StorySections />
      <TeamSection onSelectFounderTalk={(founder) => onOpenTalk({ founder })} />
      <BehindTheWorkStrip />
      <OfficeRulesSection />
      <CapabilitiesSection
        onOpenTalkWithService={(service) => onOpenTalk({ service })}
      />
      <ClosingFooter onNavigate={onNavigate} onOpenTalk={() => onOpenTalk()} />
    </main>
  );
}
