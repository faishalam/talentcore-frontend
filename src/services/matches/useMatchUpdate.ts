import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TMatchForm } from '@/app/(private)/admin/matches/[id]/validator';

type TUseMatchUpdateProps = {
  onSuccess?: (data: TMatchForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useMatchUpdate = (props?: TUseMatchUpdateProps) => {
  const useMatchUpdateFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TMatchForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TMatchForm>>(
        `/cms/matches/${id}`,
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
    mutationKey: ['useMatchUpdate'],
    mutationFn: useMatchUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useMatchUpdate;
