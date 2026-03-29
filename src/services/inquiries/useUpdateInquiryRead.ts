import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseUpdateInquiryRead = {
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
};

const useUpdateInquiryRead = (props?: TUseUpdateInquiryRead) => {
  const useUpdateInquiryReadFn = async (id: string) => {
    try {
      const response = await HeroServices.patch<TResponseType<unknown>>(
        `/cms/inquiries/${id}/read`,
        {},
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useUpdateInquiryRead'],
    mutationFn: useUpdateInquiryReadFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateInquiryRead;
