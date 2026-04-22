export type TUserList = {
  id: string;
  username: string;
  email: string;
  role: string;
  is_active?: boolean;
  created_at: string;
};

export type TUserDetail = {
  id: string;
  username: string;
  email: string;
  role: string;
  is_active?: boolean;
  created_at: string;
};

export type TUserStatistics = {
  total: number;
  total_admin: number;
  total_editor: number;
};
