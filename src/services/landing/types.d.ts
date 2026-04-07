export type TLandingHeadline = {
  id: string;
  photo_url: string;
  photo_description: string;
  title: string;
  description: string;
  created_by: string;
  created_at: string;
};

export type TLandingSponsor = {
  id: string;
  name: string;
  logo_url: string;
  website_url: string;
  type: string;
  is_active: boolean;
  created_by: string;
  created_at: string;
};

export type TLandingFaq = {
  id: string;
  question: string;
  answer: string;
  is_active: boolean;
  created_by: string;
  created_at: string;
};

export type TLandingAdvantageItem = {
  id: string;
  advantage_id: string;
  icon: string;
  title: string;
  description: string;
  is_active: boolean;
};

export type TLandingAdvantage = {
  id: string;
  label: string;
  title: string;
  description: string;
  updated_by: string;
  updated_at: string;
  items: TLandingAdvantageItem[];
};

export type TLandingProgram = {
  id: string;
  name: string;
  description: string;
  benefits: string;
  level: number;
  created_by: string;
  created_at: string;
};

export type TStats = {
  total_talents: number;
  total_games: number;
  total_teams: number;
};

export type TLandingHighlight = {
  id: string;
  type: 'news' | 'program';
  title: string;
  slug: string | null;
  content: string | null;
  description: string;
  thumbnail_url: string;
  published_at: string | null;
  level: number | null;
  created_by: string;
  created_at: string;
};

export type TLandingHome = {
  headlines: TLandingHeadline[];
  sponsors: TLandingSponsor[];
  faqs: TLandingFaq[];
  advantage: TLandingAdvantage;
  programs: TLandingProgram[];
  posts: TLandingHighlight[];
  stats: TStats;
};
