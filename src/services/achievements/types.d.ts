export type TAchievementList = {
  id: string;
  title: string;
  description: string;
  date: string;
  created_at: string;
  updated_at: string;
  talents: {
    id: string;
    ign: string;
    photo_url: string;
  }[];
};

export type TAchievementDetail = TAchievementList;
