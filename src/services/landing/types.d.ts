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

export type TLandingMatchListTeam = {
  id: string;
  name: string;
  logo_url: string;
};

export type TLandingMatchListGame = {
  id: string;
  name: string;
  photo_url: string;
};

export type TLandingMatchListItem = {
  id: string;
  title: string;
  match_date: string;
  opponent: string;
  status: 'live' | 'upcoming' | 'past';
  score_us: number | null;
  score_opponent: number | null;
  team: TLandingMatchListTeam;
  game: TLandingMatchListGame;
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
  title: TFoundationI18nText | string;
  description: TFoundationI18nText | string;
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

export type TFoundationI18nText = {
  id?: string;
  en?: string;
  zh?: string;
};

export type TFoundationCoreValue = {
  id: string;
  headline_foundation_id: string;
  title: TFoundationI18nText;
  description: TFoundationI18nText;
};

export type TFoundationHeadline = {
  id: string;
  photo_url: string;
  description: TFoundationI18nText;
  vision: TFoundationI18nText;
  mission: TFoundationI18nText;
  created_by: string;
  created_at: string;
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
  founder_name: TFoundationI18nText;
  quote: TFoundationI18nText;
  created_by: string;
  created_at: string;
};

export type TLandingFoundation = {
  headline: TFoundationHeadline;
  quote: TFoundationQuote;
};

export type TLandingTalentTeam = {
  team_name: string;
  team_logo_url: string;
  role: string;
  game: string;
  game_photo_url: string;
};

export type TLandingTalentAchievement = {
  title: string;
  description: string;
};

export type TLandingTalent = {
  id: string;
  fullname: string;
  ign: string;
  photo_url: string;
  bio: string;
  achievements: TLandingTalentAchievement[];
  created_by: string;
  created_at: string;
  updated_at: string;
  teams: TLandingTalentTeam[];
};

export type TLandingGameRole = {
  id: string;
  name: string;
};

export type TLandingGameTeam = {
  team_name: string;
  team_logo_url: string;
};

export type TLandingGame = {
  id: string;
  name: string;
  description: string;
  photo_url: string;
  relevance_curriculum: string | null;
  created_by: string;
  created_at: string;
  game_roles: TLandingGameRole[];
  teams: TLandingGameTeam[];
};
