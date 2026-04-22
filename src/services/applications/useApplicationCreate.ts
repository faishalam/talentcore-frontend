import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TApplicationForm } from '@/app/(public)/career/validator';

type TUseCreateApplicationProps = {
  onSuccess?: (data: TApplicationForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateApplication = (props?: TUseCreateApplicationProps) => {
  const useCreateApplicationFn = async (payload: TApplicationForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TApplicationForm>>(
        `/applications`,
        payload,
      );

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data?.message;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateApplication'],
    mutationFn: useCreateApplicationFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateApplication;
