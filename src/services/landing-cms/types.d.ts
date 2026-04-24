export type TI18nText = {
  id?: string;
  en?: string;
  zh?: string;
};

/* ---------- Headlines ---------- */
export type TLandingHeadlineCms = {
  id: string;
  photo_url: string;
  photo_description: TI18nText;
  title: TI18nText;
  title_highlight: TI18nText;
  description: TI18nText;
  created_by: string;
  created_at: string;
};

/* ---------- Advantages ---------- */
export type TLandingAdvantageItemCms = {
  id: string;
  advantage_id: string;
  icon: string;
  title: TI18nText;
  description: TI18nText;
  is_active?: boolean;
};

export type TLandingAdvantageCms = {
  id: string;
  label: TI18nText;
  title: TI18nText;
  description: TI18nText;
  items: TLandingAdvantageItemCms[];
  updated_by?: string;
  updated_at?: string;
};

/* ---------- Foundations ---------- */
export type TLandingCoreValueCms = {
  id: string;
  headline_foundation_id: string;
  title: TI18nText;
  description: TI18nText;
};

export type TLandingFoundationCms = {
  id: string;
  title: TI18nText;
  title_highlight: TI18nText;
  description: TI18nText;
  vision: TI18nText;
  mission: TI18nText;
  core_values: TLandingCoreValueCms[];
  created_by?: string;
  created_at?: string;
  updated_at?: string;
};

/* ---------- Quote Founders ---------- */
export type TLandingQuoteFounderCms = {
  id: string;
  photo_url: string;
  founder_name: TI18nText;
  quote: TI18nText;
  created_by?: string;
  created_at?: string;
};
