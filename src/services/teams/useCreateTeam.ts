import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTeamForm } from '@/app/(private)/admin/teams/[id]/validator';

type TUseCreateTeam = {
  onSuccess?: (data: TTeamForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateTeam = (props?: TUseCreateTeam) => {
  const useCreateTeamFn = async (payload: TTeamForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TTeamForm>>(`/cms/teams`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateTeam'],
    mutationFn: useCreateTeamFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateTeam;
