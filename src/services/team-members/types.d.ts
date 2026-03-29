export type TTeamMemberList = {
  id: string;
  team_id: string;
  talent_id: string;
  game_role_id: string;
  talent: {
    id: string;
    ign: string;
    photo_url: string;
  };
  game_role: {
    id: string;
    name: string;
  };
  created_at: string;
};

export type TTeamMemberDetail = TTeamMemberList;

export type TTeamMemberForm = {
  team_id: string;
  talent_id: string;
  game_role_id: string;
};
