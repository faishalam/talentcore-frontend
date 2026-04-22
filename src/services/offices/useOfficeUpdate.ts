import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TOfficeForm } from '@/app/(private)/admin/offices/[id]/validator';
import { TOfficeDetail } from './types';

type TUseOfficeUpdateProps = {
  onSuccess?: (data: TOfficeDetail) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useOfficeUpdate = (props?: TUseOfficeUpdateProps) => {
  const useOfficeUpdateFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TOfficeForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TOfficeDetail>>(
        `/cms/offices/${id}`,
        payload,
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useOfficeUpdate'],
    mutationFn: useOfficeUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useOfficeUpdate;
