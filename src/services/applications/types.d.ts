export type TApplicationDetail = {
  id: string;
  type: string;
  game_id: string;
  role_id: string;
  fullname: string;
  email: string;
  phone: string;
  ign: string;
  rank: string;
  cv_url: string;
  experience: string;
  is_read: boolean;
  created_at: string;
  game: {
    id: string;
    name: string;
    description: string;
    photo_url: string;
    relevance_curriculum: string;
    created_by: string;
    created_at: string;
  };
  role: {
    id: string;
    game_id: string;
    name: string;
    description: string;
    created_by: string;
  };
};

export type TApplicationList = {
  id: string;
  type: string;
  game_id?: string | null;
  role_id?: string | null;
  fullname: string;
  email: string;
  phone: string;
  ign?: string | null;
  rank?: string | null;
  cv_url?: string | null;
  experience: string;
  is_read: boolean;
  created_at: string;
  game_name?: string | null;
  role_name?: string | null;
};

export type TAppilcationStatistics = {
  total: number;
  total_talent: number;
  total_staff: number;
};
