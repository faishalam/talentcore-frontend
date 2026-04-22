import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTeamList } from './types';

type TUseTeamList = {
  onSuccess?: (data: TTeamList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    game_id?: string;
  };
  enabled?: boolean;
};

const useTeamList = (props?: TUseTeamList) => {
  const useTeamListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTeamList[]>>(`/cms/teams`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.game_id && { game_id: props.params.game_id }),
        },
      });

      if (response.status !== 200) return;

      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useTeamList', props?.params],
    queryFn: useTeamListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useTeamList;
