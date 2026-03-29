import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TRefreshResponse } from './types';

type TUseTokenRefresh = {
  onSuccess?: (data: TRefreshResponse) => void;
  onError?: (error: unknown) => void;
};

const useTokenRefresh = (props?: TUseTokenRefresh) => {
  const useTokenRefreshFn = async () => {
    try {
      const response = await HeroServices.post<TResponseType<TRefreshResponse>>(`/auth/refresh`);

      if (response.status !== 200 && response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useTokenRefresh'],
    mutationFn: useTokenRefreshFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useTokenRefresh;
