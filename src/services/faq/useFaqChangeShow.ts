import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TFaqDetail } from './types';
import { TFaqChangeShowForm } from '@/app/(private)/admin/faqs/[id]/validator';

type TUseFaqChangeShowProps = {
  onSuccess?: (data: TFaqDetail) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useFaqChangeShow = (props?: TUseFaqChangeShowProps) => {
  const useFaqChangeShowFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TFaqChangeShowForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TFaqDetail>>(
        `/cms/faqs/${id}`,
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
    mutationKey: ['useFaqChangeShow'],
    mutationFn: useFaqChangeShowFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useFaqChangeShow;
