import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TLoginPayload, TLoginResponse } from './types';

type TUseLogin = {
  onSuccess?: (data: TLoginResponse) => void;
  onError?: (error: unknown) => void;
};

const useLogin = (props?: TUseLogin) => {
  const useLoginFn = async (payload: TLoginPayload) => {
    try {
      const response = await HeroServices.post<TResponseType<TLoginResponse>>(
        `/auth/login`,
        payload,
      );

      if (response.status !== 200 && response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useLogin'],
    mutationFn: useLoginFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useLogin;
