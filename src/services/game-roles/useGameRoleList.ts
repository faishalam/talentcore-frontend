import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TGameRoleList } from './types';

type TUseGameRoleList = {
  onSuccess?: (data: TGameRoleList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    game_id?: string;
  };
  enabled?: boolean;
};

const useGameRoleList = (props?: TUseGameRoleList) => {
  const useGameRoleListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TGameRoleList[]>>(`/cms/game-roles`, {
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
    queryKey: ['useGameRoleList', props?.params],
    queryFn: useGameRoleListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useGameRoleList;
