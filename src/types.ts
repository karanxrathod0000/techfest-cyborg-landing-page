export interface StepItem {
  number: string;
  phase: string;
  title: string;
  description: string;
  details: string[];
}

export interface DomainItem {
  id: string;
  name: string;
  cyberName: string;
  description: string;
  iconName: string;
  perks: string[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  iconName: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  college: string;
  quote: string;
  avatarSeed: string;
  rating: number;
}
