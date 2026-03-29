import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTalentList } from './types';

type TUseTalentList = {
  onSuccess?: (data: TTalentList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    is_active?: boolean;
    game_id?: number;
  };
  enabled?: boolean;
};

const useTalentList = (props?: TUseTalentList) => {
  const useTalentListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTalentList[]>>(`/talents`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.is_active !== undefined && { is_active: props.params.is_active }),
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
    queryKey: ['useTalentList', props?.params],
    queryFn: useTalentListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useTalentList;
