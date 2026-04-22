import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseMatchDeleteProps = {
  onSuccess?: (data: null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useMatchDelete = (props?: TUseMatchDeleteProps) => {
  const useMatchDeleteFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(`/cms/matches/${id}`);

      if (response.status !== 200) return;

      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useMatchDelete'],
    mutationFn: useMatchDeleteFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useMatchDelete;
