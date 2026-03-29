import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseUpdateApplicationStatus = {
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
};

const useUpdateApplicationStatus = (props?: TUseUpdateApplicationStatus) => {
  const useUpdateApplicationStatusFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: { status: string };
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<unknown>>(
        `/cms/applications/${id}/status`,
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
    mutationKey: ['useUpdateApplicationStatus'],
    mutationFn: useUpdateApplicationStatusFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateApplicationStatus;
