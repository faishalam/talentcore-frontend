import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TGameList } from './types';

type TUseGameList = {
  onSuccess?: (data: TGameList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
  };
  enabled?: boolean;
};

const useGameList = (props?: TUseGameList) => {
  const useGameListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TGameList[]>>(`/cms/games`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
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
    queryKey: ['useGameList', props?.params],
    queryFn: useGameListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useGameList;
