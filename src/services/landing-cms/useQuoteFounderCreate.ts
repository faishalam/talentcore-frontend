import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TQuoteFounderForm } from '@/app/(private)/admin/landing-foundations/validator';
import { TLandingQuoteFounderCms } from './types';

type TUseQuoteFounderCreate = {
  onSuccess?: (data: TLandingQuoteFounderCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useQuoteFounderCreate = (props?: TUseQuoteFounderCreate) => {
  const useQuoteFounderCreateFn = async (payload: TQuoteFounderForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TLandingQuoteFounderCms>>(
        `/cms/landing/quote-founders`,
        payload,
      );
      if (response.status !== 201) return;
      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useQuoteFounderCreate'],
    mutationFn: useQuoteFounderCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useQuoteFounderCreate;
