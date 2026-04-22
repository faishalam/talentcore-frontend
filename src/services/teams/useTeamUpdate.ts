import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTeamForm } from '@/app/(private)/admin/teams/[id]/validator';

type TUseTeamUpdateProps = {
  onSuccess?: (data: TTeamForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useTeamUpdate = (props?: TUseTeamUpdateProps) => {
  const useTeamUpdateFn = async ({ id, payload }: { id: string; payload: Partial<TTeamForm> }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TTeamForm>>(
        `/cms/teams/${id}`,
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
    mutationKey: ['useTeamUpdate'],
    mutationFn: useTeamUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useTeamUpdate;
