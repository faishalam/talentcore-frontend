import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTeamMemberForm } from '@/app/(private)/admin/teams/[id]/validator';

type TUseCreateTeamMember = {
  onSuccess?: (data: TTeamMemberForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateTeamMember = (props?: TUseCreateTeamMember) => {
  const useCreateTeamMemberFn = async (payload: TTeamMemberForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TTeamMemberForm>>(
        `/cms/team-members`,
        payload,
      );

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateTeamMember'],
    mutationFn: useCreateTeamMemberFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateTeamMember;
