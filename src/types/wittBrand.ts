export type Lang = 'es' | 'en';

export type LegalPageId = 'privacy' | 'cookies' | 'terms';

export type PageRoute = 'home' | 'work' | 'about' | LegalPageId;

export interface CookieConsentPreferences {
  version: 1;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export type ServiceId =
  | 'web-dev'
  | 'catalogs-menus'
  | 'booking-scheduling'
  | 'automation'
  | 'saas'
  | 'training'
  | 'support'
  | 'brand-growth';

export type ProjectCategoryFilter = 'all' | 'saas' | 'web' | 'automation' | 'brand-growth';

export type SectorId =
  | 'gastronomia'
  | 'hoteleria'
  | 'salud'
  | 'educacion'
  | 'turismo'
  | 'comercio'
  | 'deportes'
  | 'b2b-saas';

export interface FounderMember {
  id: string;
  name: string;
  fullName: string;
  role: string;
  specialty: string;
  bio: string;
  professionalProfile: string;
  contribution: string;
  workPhilosophy: string;
  linkedinUrl?: string;
  image: string;
  pillars: string[];
  email: string;
  whatsappDigits: string;
  whatsappDisplay: string;
}

export interface WhatsAppContact {
  id: 'majo' | 'ricardo' | 'laura' | 'ivan';
  name: string;
  roleShort: {
    es: string;
    en: string;
  };
  digits: string;
  display: string;
}

export interface WorkDimension {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface SectorItem {
  id: SectorId;
  name: string;
  examples: string;
  needsSolved: string;
  recommendedTools: string[];
}

export interface OfficePrinciple {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export interface CapabilityTag {
  id: string;
  label: string;
  serviceId: ServiceId;
  category: string;
  detail: string;
  deliverable: string;
}

export interface BehindTheWorkItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  categoryId: Exclude<ProjectCategoryFilter, 'all'>;
  tagline: string;
  summary: string;
  primaryImage: string;
  secondaryImage: string;
  secondaryTitle: string;
  secondaryMetrics: string[];
  serviceId: ServiceId;
  monogram: string;
  accentStyle: 'acid' | 'graphite';
}

export type ServiceJourneyIcon =
  | 'saas'
  | 'web'
  | 'automation'
  | 'brand'
  | 'seo'
  | 'metrics'
  | 'ads'
  | 'training';

export interface ServicePillarItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  serviceId: ServiceId;
  iconName: ServiceJourneyIcon;
}

export interface UseCaseCardItem {
  id: string;
  sector: string;
  headline: string;
  description: string;
  improvementLabel: string;
  improvementText: string;
  tools: string[];
}

export interface ManifestoPhrase {
  text: string;
  badgeAfter?: {
    label: string;
    tone: 'acid' | 'graphite' | 'white';
    rotate: number;
  };
}
