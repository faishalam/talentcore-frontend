import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTeamForm } from '@/app/(private)/admin/teams/[id]/validator';

type TUseUpdateTeam = {
  onSuccess?: (data: TTeamForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateTeam = (props?: TUseUpdateTeam) => {
  const useUpdateTeamFn = async ({ id, payload }: { id: string; payload: Partial<TTeamForm> }) => {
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
    mutationKey: ['useUpdateTeam'],
    mutationFn: useUpdateTeamFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateTeam;
