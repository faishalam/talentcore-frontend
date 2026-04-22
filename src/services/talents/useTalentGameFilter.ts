import { useInfiniteQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TGameList } from '../games/types';

type TUseTalentGameFilter = {
  params?: {
    search?: string;
    limit?: number;
  };
};

const useTalentGameFilter = (props?: TUseTalentGameFilter) => {
  const limit = props?.params?.limit ?? 10;

  const useTalentGameFilterFn = async ({ pageParam = 1 }: { pageParam: number }) => {
    try {
      const response = await HeroServices.get<TResponseType<TGameList[]>>(`/cms/games`, {
        params: {
          page: pageParam,
          limit,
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
    queryKey: ['useTalentGameFilter', props?.params],
    queryFn: useTalentGameFilterFn,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage?.meta?.has_next) return undefined;
      return lastPage.meta.page + 1;
    },
  });

  const options: TGameList[] =
    query.data?.pages.flatMap((page) => page?.data ?? []) ?? [];

  return { ...query, options };
};

export default useTalentGameFilter;
