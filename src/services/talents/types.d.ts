export type TTalentTeamMember = {
  id: string;
  team_id: string;
  talent_id: string;
  game_role_id: string;
  joined_at: string;
  team: {
    id: string;
    name: string;
    user_id: string;
    game_id: string;
    description: string | null;
    logo_url: string | null;
    created_at: string;
    updated_at: string;
    game: {
      id: string;
      name: string;
      description: string;
      photo_url: string;
      relevance_curriculum: string;
      created_by: string;
      created_at: string;
    };
  };
  game_role: {
    id: string;
    game_id: string;
    name: string;
    description: string;
    created_by: string;
  };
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
  achievements: string[];
  created_by: string;
  created_at: string;
  updated_at: string;
  team_members: TTalentTeamMember[];
};

export type TTalentDetail = TTalentList & {
  achievements: {
    id: string;
    title: string;
    description: string;
    date: string;
  }[];
};
