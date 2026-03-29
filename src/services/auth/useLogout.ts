import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseLogout = {
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
};

const useLogout = (props?: TUseLogout) => {
  const useLogoutFn = async (refreshToken?: string) => {
    try {
      const response = await HeroServices.post<TResponseType<null>>(`/auth/logout`, {
        refresh_token: refreshToken,
      });

      if (response.status !== 200 && response.status !== 201) return;

      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useLogout'],
    mutationFn: useLogoutFn,
    onSuccess: () => {
      props?.onSuccess?.();
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useLogout;
