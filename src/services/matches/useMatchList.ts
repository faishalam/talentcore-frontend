import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TMatchList } from './types';

type TUseMatchList = {
  onSuccess?: (data: TMatchList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    team_id?: string;
    status?: string;
  };
  enabled?: boolean;
};

const useMatchList = (props?: TUseMatchList) => {
  const useMatchListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TMatchList[]>>(`/cms/matches`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.team_id && { team_id: props.params.team_id }),
          ...(props?.params?.status && { status: props.params.status }),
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
    queryKey: ['useMatchList', props?.params],
    queryFn: useMatchListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useMatchList;
