export type TTeamMember = {
  id: string;
  talent_id: string;
  game_role_id: string;
  joined_at: string;
  talent_name: string;
  talent_fullname: string;
  game_role_name: string;
  game_id: string;
  game_name: string;
};

export type TTeamList = {
  id: string;
  name: string;
  user_id: string;
  game_id: string;
  game_name: string;
  description: string;
  logo_url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  team_members: TTeamMember[];
};

export type TTeamStatistics = {
  total_teams: number;
  total_members: number;
  active_teams: number;
};

export type TTeamDetail = TTeamList;
