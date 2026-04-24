export type TTalentTeamMember = {
  id: string;
  team_id: string;
  game_role_id: string;
  joined_at: string;
  game_role: {
    name: string;
    description: string;
  };
  team_name: string;
  game_id: string;
  game_name: string;
};

export type TTalentList = {
  id: string;
  user_id: string | null;
  fullname: string;
  ign: string;
  rank: string;
  kda: string;
  winrate: string;
  total_match: number;
  photo_url: string;
  bio: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  team_members: TTalentTeamMember[];
  achievements?: {
    id: string;
    title: string;
    description: string;
    date: string;
  }[];
};

export type TTalentDetail = TTalentList & {
  achievements: {
    id: string;
    title: string;
    description: string;
    date: string;
  }[];
};

export type TTalentStatistics = {
  total_talents: number;
  average_kda: number;
  average_winrate: number;
  total_matches: number;
};
