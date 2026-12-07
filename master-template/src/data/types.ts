export interface ServiceItem {
  title: string;
  description: string;
  badge?: string;
}

export interface TrustPoint {
  value: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  meta: {
    title: string;
    description: string;
    lang: string;
    canonicalUrl: string;
    schemaType: "LegalService" | "AutoRepair" | "LocalBusiness";
  };
  theme: {
    /** Accent color hex for buttons and highlights */
    accentHex: string;
    /** Dark primary hex for hero/header contrast */
    primaryHex: string;
  };
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    city: string;
    address: string;
    postalCode: string;
    phone: string;
    phoneHref: string;
    email: string;
    hours: string;
    googleMapsEmbedQuery: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  trustPoints: TrustPoint[];
  services: {
    heading: string;
    subheading: string;
    items: ServiceItem[];
  };
  about: {
    heading: string;
    paragraphs: string[];
    highlights: string[];
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  contact: {
    heading: string;
    subheading: string;
    serviceOptions: string[];
    /** Production n8n Webhook URL; leave empty in demo mode to simulate instant success */
    webhookUrl: string;
  };
  legal: {
    administratorName: string;
    rodoEmail: string;
  };
}
