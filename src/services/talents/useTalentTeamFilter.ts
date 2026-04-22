import { useInfiniteQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';

export type TTalentTeamOption = {
  id: string;
  name: string;
};

type TUseTalentTeamFilter = {
  params?: {
    game_id?: string;
    search?: string;
    limit?: number;
  };
  enabled?: boolean;
};

const useTalentTeamFilter = (props?: TUseTalentTeamFilter) => {
  const limit = props?.params?.limit ?? 10;

  const useTalentTeamFilterFn = async ({ pageParam = 1 }: { pageParam: number }) => {
    try {
      const response = await HeroServices.get<TResponseType<TTalentTeamOption[]>>(`/cms/teams`, {
        params: {
          page: pageParam,
          limit,
          ...(props?.params?.game_id && { game_id: props.params.game_id }),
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

  const query = useInfiniteQuery({
    queryKey: ['useTalentTeamFilter', props?.params],
    queryFn: useTalentTeamFilterFn,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage?.meta?.has_next) return undefined;
      return lastPage.meta.page + 1;
    },
    enabled: props?.enabled ?? !!props?.params?.game_id,
  });

  const options: TTalentTeamOption[] =
    query.data?.pages.flatMap((page) => page?.data ?? []) ?? [];

  return { ...query, options };
};

export default useTalentTeamFilter;
