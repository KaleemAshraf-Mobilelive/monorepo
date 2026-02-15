// T005 - TypeScript Interfaces
export interface Episode {
  id: string;
  title: string;
  description: string;
  artwork_url: string;
  audio_url: string;
  duration_seconds: number;
  publish_date: string;
  transcript?: string;
  show_notes?: string;
  featured: boolean;
}

export interface Host {
  id: string;
  name: string;
  bio: string;
  photo_url: string;
  social_links?: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface PodcastMetadata {
  name: string;
  description: string;
  logo_url: string;
  website: string;
  language: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Metadata {
  title: string;
  description: string;
  og_image?: string;
  og_type?: string;
}
