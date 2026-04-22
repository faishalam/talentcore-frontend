import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTalentList } from './types';

type TUseTalentList = {
  onSuccess?: (data: TResponseType<TTalentList>) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    game_id?: string;
    team_id?: string;
  };
};

const useTalentList = (props?: TUseTalentList) => {
  const useTalentListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTalentList[]>>(`/cms/talents`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.game_id && { game_id: props.params.game_id }),
          ...(props?.params?.team_id && { team_id: props.params.team_id }),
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
    enabled: !!props?.params,
  });

  return { ...query };
};

export default useTalentList;
