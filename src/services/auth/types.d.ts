export type TLoginPayload = {
  email: string;
  password: string;
};

export type TLoginResponse = {
  access_token: string;
  refresh_token: string;
  user: TUserProfile;
};

export type TUserProfile = {
  id: string;
  username: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
};

export type TRefreshResponse = {
  access_token: string;
};
