import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TFaqForm } from '@/app/(private)/admin/faqs/[id]/validator';

type TUseFaqCreateProps = {
  onSuccess?: (data: TFaqForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useFaqCreate = (props?: TUseFaqCreateProps) => {
  const useFaqCreateFn = async (payload: TFaqForm) => {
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
    mutationKey: ['useFaqCreate'],
    mutationFn: useFaqCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useFaqCreate;
