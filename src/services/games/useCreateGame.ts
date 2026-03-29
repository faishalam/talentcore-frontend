import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TGameForm } from '@/app/(private)/admin/games/[id]/validator';

type TUseCreateGame = {
  onSuccess?: (data: TGameForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateGame = (props?: TUseCreateGame) => {
  const useCreateGameFn = async (payload: TGameForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TGameForm>>(`/cms/games`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateGame'],
    mutationFn: useCreateGameFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateGame;
