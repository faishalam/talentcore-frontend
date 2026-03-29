import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TFaqForm } from '@/app/(private)/admin/faqs/[id]/validator';

type TUseUpdateFaq = {
  onSuccess?: (data: TFaqForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateFaq = (props?: TUseUpdateFaq) => {
  const useUpdateFaqFn = async ({ id, payload }: { id: string; payload: Partial<TFaqForm> }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TFaqForm>>(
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
    mutationKey: ['useUpdateFaq'],
    mutationFn: useUpdateFaqFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateFaq;
