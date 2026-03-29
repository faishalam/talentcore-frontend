export type TUserList = {
  id: string;
  username: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
};

export type TUserDetail = TUserList;

export type TUserForm = {
  username: string;
  email: string;
  password?: string;
  role: string;
};
