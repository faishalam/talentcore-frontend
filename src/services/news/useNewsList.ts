import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TNewSList } from './types';

type TUseNewsListProps = {
  onSuccess?: (data: TNewSList[]) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    type?: string;
  };
  enabled?: boolean;
};

const useNewsList = (props?: TUseNewsListProps) => {
  const useNewsListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TNewSList[]>>(`/cms/news`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.type && { type: props.params.type }),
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
