import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TNewsList } from './types';

type TUseNewsList = {
  onSuccess?: (data: TNewsList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    status?: string;
  };
  enabled?: boolean;
};

const useNewsList = (props?: TUseNewsList) => {
  const useNewsListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TNewsList[]>>(`/cms/news`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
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
    queryKey: ['useNewsList', props?.params],
    queryFn: useNewsListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useNewsList;
