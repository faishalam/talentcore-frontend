import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TFaqForm } from '@/app/(private)/admin/faqs/[id]/validator';

type TUseCreateFaq = {
  onSuccess?: (data: TFaqForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateFaq = (props?: TUseCreateFaq) => {
  const useCreateFaqFn = async (payload: TFaqForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TFaqForm>>(`/cms/faqs`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateFaq'],
    mutationFn: useCreateFaqFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateFaq;
