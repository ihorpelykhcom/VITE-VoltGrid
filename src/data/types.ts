export interface TrustItem {
  icon: string;
  label: string;
}

export interface OverviewSlide {
  image: string;
  alt: string;
  date: string;
  title: string;
  category: string;
}

export interface StatItem {
  value: string;
  suffix: string;
  title: string;
  description: string;
}

export interface BrandItem {
  icon: string;
  name: string;
}

export interface CapabilityItem {
  value: string;
  suffix: string;
  title: string;
  description: string;
}

export interface SolutionItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  serviceSlug: string;
  ctaLabel: string;
}

export interface BenefitItem {
  icon: string;
  title: string;
  description: string;
  defaultOpen?: boolean;
}

export interface ProjectItem {
  title: string;
  description: string;
  image: string;
}

export interface NeighborhoodItem {
  name: string;
  zip: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  bullets: string[];
}

export interface ReviewItem {
  name: string;
  detail: string;
  quote: string;
  image: string;
}

export interface ScenarioCardItem {
  number: string;
  title: string;
  format: string;
  control: string;
  focus: string;
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
