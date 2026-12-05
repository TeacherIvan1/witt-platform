export type Lang = 'es' | 'en';

export type ServiceId =
  | 'web-dev'
  | 'catalogs-menus'
  | 'booking-scheduling'
  | 'automation'
  | 'saas'
  | 'training'
  | 'support'
  | 'brand-growth';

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
  role: string;
  specialty: string;
  bio: string;
  image: string;
  pillars: string[];
  email: string;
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
