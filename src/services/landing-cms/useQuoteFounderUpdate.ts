import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TQuoteFounderForm } from '@/app/(private)/admin/landing-foundations/validator';
import { TLandingQuoteFounderCms } from './types';

type TUseQuoteFounderUpdate = {
  onSuccess?: (data: TLandingQuoteFounderCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useQuoteFounderUpdate = (props?: TUseQuoteFounderUpdate) => {
  const useQuoteFounderUpdateFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TQuoteFounderForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TLandingQuoteFounderCms>>(
        `/cms/landing/quote-founders/${id}`,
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
    mutationKey: ['useQuoteFounderUpdate'],
    mutationFn: useQuoteFounderUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useQuoteFounderUpdate;
