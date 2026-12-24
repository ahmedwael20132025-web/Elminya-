export type Language = 'ar' | 'en';

export type EraId =
  | 'pharaonic'
  | 'greco-roman'
  | 'coptic'
  | 'islamic'
  | 'modern';

export type PageRoute =
  | 'home'
  | 'journey'
  | 'sites'
  | 'map'
  | 'gallery'
  | 'sources';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface SiteReference {
  title: BilingualText;
  institution: string;
  url: string;
}

export interface HistoricalEra {
  id: EraId;
  order: string;
  period: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  narrative: BilingualText;
  highlights: BilingualText[];
  image: string;
  imageCaption: BilingualText;
  bgTone: string;
  accentHex: string;
  keySiteIds: string[];
}

export interface ArchaeologicalSite {
  id: string;
  name: BilingualText;
  ancientName?: BilingualText;
  era: EraId;
  secondaryEras?: EraId[];
  periodLabel: BilingualText;
  location: BilingualText;
  bank: 'east' | 'west' | 'central';
  coordinates: {
    lat: number;
    lng: number;
    label: string;
    approximate?: boolean;
  };
  image: string;
  imageCaption: BilingualText;
  summary: BilingualText;
  story: BilingualText;
  discoveries: BilingualText[];
  monuments: BilingualText[];
  visitingInfo: BilingualText;
  category: 'necropolis' | 'city' | 'temple' | 'monastery' | 'museum' | 'heritage';
  featured?: boolean;
  references: SiteReference[];
}

export interface HistoricalStory {
  id: string;
  era: EraId;
  title: BilingualText;
  subtitle: BilingualText;
  readTime: BilingualText;
  image: string;
  siteId: string;
  chapters: {
    heading: BilingualText;
    body: BilingualText;
  }[];
  sourceNote: BilingualText;
}

export interface HistoricalFact {
  id: string;
  numberLabel: string;
  title: BilingualText;
  fact: BilingualText;
  era: EraId;
  sourceName: string;
  sourceUrl: string;
}

export interface MediaResource {
  id: string;
  title: BilingualText;
  institution: string;
  type: 'archive' | 'documentation' | 'virtual-guide';
  description: BilingualText;
  url: string;
}

export interface SourceEntry {
  id: string;
  category: 'official' | 'academic' | 'encyclopedia' | 'museum';
  title: BilingualText;
  organization: string;
  url: string;
  scope: BilingualText;
}
