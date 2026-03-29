export type TTeamList = {
  id: string;
  name: string;
  game_id: string;
  description: string;
  logo_url: string;
  created_at: string;
  updated_at: string;
};

export type TTeamDetail = TTeamList & {
  game: {
    id: string;
    name: string;
  };
  members: {
    id: string;
    talent: {
      id: string;
      ign: string;
      photo_url: string;
    };
    game_role: {
      id: string;
      name: string;
    };
  }[];
};
