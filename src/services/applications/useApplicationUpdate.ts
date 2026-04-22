import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TApplicationDetail } from './types';

type TUseApplicationUpdateProps = {
  onSuccess?: (data: TApplicationDetail | null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useApplicationUpdate = (props?: TUseApplicationUpdateProps) => {
  const useApplicationUpdateFn = async (id: string) => {
    try {
      const response = await HeroServices.patch<TResponseType<TApplicationDetail>>(
        `/cms/applications/${id}/read`,
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useApplicationUpdate'],
    mutationFn: useApplicationUpdateFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useApplicationUpdate;
