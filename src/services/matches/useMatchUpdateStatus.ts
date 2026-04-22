import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TMatchList } from './types';

type TUseMatchUpdateStatusProps = {
  onSuccess?: (data: TMatchList) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useMatchUpdateStatus = (props?: TUseMatchUpdateStatusProps) => {
  const useMatchUpdateStatusFn = async ({
    id,
    status,
  }: {
    id: string;
    status: 'upcoming' | 'live' | 'past';
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TMatchList>>(`/cms/matches/${id}`, {
        status,
      });

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useMatchUpdateStatus'],
    mutationFn: useMatchUpdateStatusFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useMatchUpdateStatus;
