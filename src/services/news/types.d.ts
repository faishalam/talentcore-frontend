export type TNewsList = {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnail_url: string;
  status: string;
  author_id: string;
  created_at: string;
  updated_at: string;
};

export type TNewsDetail = TNewsList & {
  media: TMediaItem[];
};

export type TMediaItem = {
  id: string;
  type: string;
  url: string;
  thumbnail_url: string;
  title: string;
};
