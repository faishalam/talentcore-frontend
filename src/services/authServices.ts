import Axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL;

export const AuthServices = Axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: false,
});

AuthServices.interceptors.response.use((response) => response);
