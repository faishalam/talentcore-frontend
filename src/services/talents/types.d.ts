export type TTalentList = {
  id: string;
  ign: string;
  rank: string;
  kda: number;
  winrate: number;
  bio: string;
  is_active: boolean;
  photo_url: string;
  created_at: string;
  updated_at: string;
};

export type TTalentDetail = TTalentList & {
  achievements: {
    id: string;
    title: string;
    description: string;
    date: string;
  }[];
};
