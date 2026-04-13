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

export type TLandingMatchTeam = {
  id: string;
  name: string;
  user_id: string;
  game_id: string;
  description: string;
  logo_url: string;
  created_at: string;
  updated_at: string;
};

export type TLandingMatch = {
  id: string;
  title: string;
  team_id: string;
  game_id: string;
  match_date: string;
  opponent: string;
  status: 'live' | 'upcoming' | 'past';
  score_us: number | null;
  score_opponent: number | null;
  created_by: string;
  created_at: string;
  team: TLandingMatchTeam;
};

export type TLandingMatches = {
  live: TLandingMatch[];
  upcoming: TLandingMatch[];
  past: TLandingMatch[];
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
  type: 'program';
  title: string;
  content: string | null;
  description: string;
  thumbnail_url: string;
  published_at: string | null;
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
  created_by: string;
  created_at: string;
};

export type TLandingNews = {
  id: string;
  type: 'news' | 'program';
  title: string;
  content: string | null;
  description: string;
  thumbnail_url: string;
  published_at: string | null;
  created_by: string;
  created_at: string;
};

export type TLandingNewsCreator = {
  id: string;
  username: string;
};

export type TLandingNewsMedia = {
  id: string;
  type: 'image' | 'video';
  url: string | null;
  title: string;
  description?: string;
  thumbnail_url: string;
  created_by: string;
  created_at: string;
};

export type TLandingNewsDetail = TLandingNews & {
  media: TLandingNewsMedia[];
  creator: TLandingNewsCreator | null;
};

export type TLandingOffice = {
  id: string;
  name: string;
  address: string | null;
  city: string;
  phone: string | null;
  email: string | null;
  description: string;
  lat: string | null;
  lng: string | null;
  order: number;
  is_head_office: boolean;
  is_future_plan: boolean;
  is_active: boolean;
  created_by: string;
  created_at: string;
};

export type TLandingOffices = {
  head_office: TLandingOffice | null;
  active: TLandingOffice[];
  future: TLandingOffice[];
};

export type TLandingGallery = {
  id: string;
  type: 'image' | 'video';
  content_url: string | null;
  title: string;
  description: string;
  thumbnail_url: string;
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

export type TFoundationCoreValue = {
  id: string;
  headline_foundation_id: string;
  title: string;
  description: string;
};

export type TFoundationHeadline = {
  id: string;
  title: string;
  title_highlight: string;
  description: string;
  vision: string;
  mission: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  core_values: TFoundationCoreValue[];
};

export type TFoundationTrainingItem = {
  id: string;
  training_structure_id: string;
  phase: string;
  timeline: string;
  title: string;
  description: string;
  highlights: string;
};

export type TFoundationTraining = {
  id: string;
  label: string;
  title: string;
  description: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  items: TFoundationTrainingItem[];
};

export type TFoundationQuote = {
  id: string;
  photo_url: string;
  quote: string;
  founder_name: string;
  created_by: string;
  created_at: string;
};

export type TLandingFoundation = {
  headline: TFoundationHeadline;
  quote: TFoundationQuote;
};
