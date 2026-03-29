export type TLoginPayload = {
  email: string;
  password: string;
};

export type TLoginResponse = {
  accessToken: string;
  user: TUserProfile;
};

export type TUserProfile = {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  photo: string | null;
  role: string;
  merchant_features?: { feature_code: string; is_enabled: boolean }[];
};

export type TRefreshResponse = {
  accessToken: string;
};
