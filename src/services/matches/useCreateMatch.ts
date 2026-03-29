import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TMatchForm } from '@/app/(private)/admin/matches/[id]/validator';

type TUseCreateMatch = {
  onSuccess?: (data: TMatchForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateMatch = (props?: TUseCreateMatch) => {
  const useCreateMatchFn = async (payload: TMatchForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TMatchForm>>(`/cms/matches`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateMatch'],
    mutationFn: useCreateMatchFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateMatch;
