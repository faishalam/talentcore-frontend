export type TGameRole = {
  id: string;
  game_id: string;
  name: string;
  description: string;
  created_by: string;
};

export type TGameList = {
  id: string;
  name: string;
  description: string;
  photo_url: string;
  relevance_curriculum: string;
  created_by: string;
  created_at: string;
  game_roles: TGameRole[];
};

export type TGameDetail = TGameList;
