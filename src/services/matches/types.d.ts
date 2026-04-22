export type TMatchList = {
  id: string;
  title: string;
  team_id: string;
  game_id: string;
  match_date: string;
  opponent: string;
  status: 'upcoming' | 'live' | 'past';
  score_us: number | null;
  score_opponent: number | null;
  created_by: string;
  created_at: string;
  team: {
    id: string;
    name: string;
    logo_url: string | null;
  };
  game: {
    id: string;
    name: string;
    photo_url: string | null;
  };
};

export type TMatchStatistics = {
  total_matches: number;
  upcoming: number;
  live: number;
  past: number;
};

export type TMatchDetail = {
  id: string;
  title: string;
  team_id: string;
  game_id: string;
  match_date: string;
  opponent: string;
  status: string;
  score_us?: number | null;
  score_opponent?: number | null;
};
