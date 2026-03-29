export type TGameList = {
  id: string;
  name: string;
  description: string;
  logo_url: string;
  created_at: string;
  updated_at: string;
};

export type TGameDetail = TGameList & {
  game_roles: {
    id: string;
    name: string;
    description: string;
  }[];
};
