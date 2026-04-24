import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseHeadlineDelete = {
  onSuccess?: (data: null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useHeadlineDelete = (props?: TUseHeadlineDelete) => {
  const useHeadlineDeleteFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(
        `/cms/landing/headlines/${id}`,
      );
      if (response.status !== 200) return;
      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useHeadlineDelete'],
    mutationFn: useHeadlineDeleteFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useHeadlineDelete;
