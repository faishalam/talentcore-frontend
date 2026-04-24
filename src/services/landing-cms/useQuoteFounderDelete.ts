import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseQuoteFounderDelete = {
  onSuccess?: (data: null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useQuoteFounderDelete = (props?: TUseQuoteFounderDelete) => {
  const useQuoteFounderDeleteFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(
        `/cms/landing/quote-founders/${id}`,
      );
      if (response.status !== 200) return;
      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useQuoteFounderDelete'],
    mutationFn: useQuoteFounderDeleteFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useQuoteFounderDelete;
