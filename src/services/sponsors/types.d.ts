export type TSponsorList = {
  id: string;
  name: string;
  logo_url: string;
  website_url: string;
  type: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type TSponsorDetail = TSponsorList;
