import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseDeleteTeamMember = {
  onSuccess?: (data: null) => void;
  onError?: (error: unknown) => void;
};

const useDeleteTeamMember = (props?: TUseDeleteTeamMember) => {
  const useDeleteTeamMemberFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(`/cms/team-members/${id}`);

      if (response.status !== 200) return;

      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useDeleteTeamMember'],
    mutationFn: useDeleteTeamMemberFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useDeleteTeamMember;
