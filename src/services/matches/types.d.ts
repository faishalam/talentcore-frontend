export type TMatchList = {
  id: string;
  team_id: string;
  title: string;
  match_date: string;
  opponent: string;
  result: string | null;
  score: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

export type TMatchDetail = TMatchList & {
  team: {
    id: string;
    name: string;
    logo_url: string;
  };
};
