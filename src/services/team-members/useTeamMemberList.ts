import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTeamMemberList } from './types';

type TUseTeamMemberList = {
  onSuccess?: (data: TTeamMemberList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    team_id?: string;
  };
  enabled?: boolean;
};

const useTeamMemberList = (props?: TUseTeamMemberList) => {
  const useTeamMemberListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTeamMemberList[]>>(
        `/cms/team-members`,
        {
          params: {
            page: props?.params?.page,
            limit: props?.params?.limit,
            ...(props?.params?.search && { search: props.params.search }),
            ...(props?.params?.team_id && { team_id: props.params.team_id }),
          },
        },
      );

      if (response.status !== 200) return;

      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useTeamMemberList', props?.params],
    queryFn: useTeamMemberListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useTeamMemberList;
