import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TMatchForm } from '@/app/(private)/admin/matches/[id]/validator';

type TUseUpdateMatch = {
  onSuccess?: (data: TMatchForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateMatch = (props?: TUseUpdateMatch) => {
  const useUpdateMatchFn = async ({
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
    mutationKey: ['useUpdateMatch'],
    mutationFn: useUpdateMatchFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateMatch;
