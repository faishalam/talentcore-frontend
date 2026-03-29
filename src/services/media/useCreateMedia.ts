import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseCreateMedia = {
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
};

const useCreateMedia = (props?: TUseCreateMedia) => {
  const useCreateMediaFn = async (payload: FormData) => {
    try {
      const response = await HeroServices.post<TResponseType<unknown>>(`/cms/media`, payload, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateMedia'],
    mutationFn: useCreateMediaFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateMedia;
