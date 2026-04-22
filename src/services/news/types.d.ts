export type TNewSList = {
  id: string;
  type: string;
  title: string;
  content: string;
  description: string;
  thumbnail_url: string;
  published_at: string;
  created_by: string;
  created_at: string;
};

export type TNewsDetail = {
  id: string;
  type: string;
  title: string;
  content: string;
  description: string;
  thumbnail_url: string;
  published_at: string;
  created_by: string;
  created_at: string;
};

export type TNewsStatistics = {
  total: number;
  total_news: number;
  total_program: number;
};
