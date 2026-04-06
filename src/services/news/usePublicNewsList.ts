import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TNewsList } from './types';

type TUsePublicNewsList = {
  params?: {
    page?: number;
    limit?: number;
  };
  enabled?: boolean;
};

const usePublicNewsList = (props?: TUsePublicNewsList) => {
  const usePublicNewsListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TNewsList[]>>(`/news`, {
        params: {
          page: props?.params?.page ?? 1,
          limit: props?.params?.limit ?? 9,
        },
      });

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['usePublicNewsList', props?.params],
    queryFn: usePublicNewsListFn,
    enabled: props?.enabled ?? true,
  });

  return { ...query };
};

export default usePublicNewsList;
