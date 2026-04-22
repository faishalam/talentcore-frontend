import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TInquiriesDetail } from './types';

type TUseInquiriesUpdateProps = {
  onSuccess?: (data: TInquiriesDetail | null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useInquiriesUpdate = (props?: TUseInquiriesUpdateProps) => {
  const useInquiriesUpdateFn = async (id: string) => {
    try {
      const response = await HeroServices.patch<TResponseType<TInquiriesDetail>>(
        `/cms/inquiries/${id}/read`,
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useInquiriesUpdate'],
    mutationFn: useInquiriesUpdateFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useInquiriesUpdate;
