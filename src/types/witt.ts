export type PageRoute = 'about' | 'work' | 'home';

export type ServiceId =
  | 'saas'
  | 'web-ops'
  | 'automation'
  | 'brand-redesign'
  | 'google-indexing'
  | 'metrics-tracking'
  | 'ad-campaigns';

export interface Founder {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  pillars: string[];
  email: string;
}

export interface OfficeRule {
  number: string;
  title: string;
  description: string;
  wittPrinciple: string;
}

export interface CapabilityItem {
  id: string;
  label: string;
  pillarId: ServiceId;
  detail: string;
}

export interface ServicePillar {
  id: ServiceId;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  deliverables: string[];
  metric: string;
}

export interface BehindTheWorkItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  category: string;
  pillarIds: ServiceId[];
  metric: string;
  metricLabel: string;
  summary: string;
  challenge: string;
  execution: string;
  image: string;
  year: string;
}
