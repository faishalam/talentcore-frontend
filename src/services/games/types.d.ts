export type TTeams = {
  id: string;
  name: string;
  user_id: string;
  game_id: string;
  description: string;
  logo_url: string;
  created_at: string;
  updated_at: string;
  team_members: {
    id: string;
    talent_id: string;
    game_role_id: string;
    joined_at: string;
    talent_name: string;
    talent_fullname: string;
    game_role_name: string;
  }[];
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
  teams: TTeams[];
};

export type TGameRole = {
  id: string;
  game_id: string;
  name: string;
  description: string;
  created_by: string;
};

export type TGameStatistics = {
  total_games: number;
  total_roles: number;
  total_teams: number;
};

export type TGameDetail = TGameList;
