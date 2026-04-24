import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseFoundationDelete = {
  onSuccess?: (data: null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useFoundationDelete = (props?: TUseFoundationDelete) => {
  const useFoundationDeleteFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(
        `/cms/landing/foundations/${id}`,
      );
      if (response.status !== 200) return;
      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useFoundationDelete'],
    mutationFn: useFoundationDeleteFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useFoundationDelete;
