import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TGameForm } from '@/app/(private)/admin/games/[id]/validator';

type TUseGameUpdateProps = {
  onSuccess?: (data: TGameForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useGameUpdate = (props?: TUseGameUpdateProps) => {
  const useGameUpdateFn = async ({ id, payload }: { id: string; payload: Partial<TGameForm> }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TGameForm>>(
        `/cms/games/${id}`,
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
    mutationKey: ['useGameUpdate'],
    mutationFn: useGameUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useGameUpdate;
