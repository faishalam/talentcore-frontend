import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TInquiryForm } from '@/app/(public)/contact/validator';

type TUseCreateInquiry = {
  onSuccess?: (data: TInquiryForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateInquiry = (props?: TUseCreateInquiry) => {
  const useCreateInquiryFn = async (payload: TInquiryForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TInquiryForm>>(`/inquiries`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateInquiry'],
    mutationFn: useCreateInquiryFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateInquiry;
