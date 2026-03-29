import Cookies from 'js-cookie';

let accessToken: string | null = null;

export const authServices = {
  getAccessToken: (): string | null => {
    return accessToken;
  },

  setAccessToken: (token: string) => {
    accessToken = token;
  },

  clearAccessToken: () => {
    accessToken = null;
  },

  getRefreshTokenExists: (): boolean => {
    return !!Cookies.get('refreshToken');
  },
};
