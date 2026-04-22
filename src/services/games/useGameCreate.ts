import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TGameForm } from '@/app/(private)/admin/games/[id]/validator';

type TUseGameCreateProps = {
  onSuccess?: (data: TGameForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useGameCreate = (props?: TUseGameCreateProps) => {
  const useGameCreateFn = async (payload: TGameForm) => {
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
    mutationKey: ['useGameCreate'],
    mutationFn: useGameCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useGameCreate;
