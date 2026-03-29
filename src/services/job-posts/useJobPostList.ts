import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TJobPostList } from './types';

type TUseJobPostList = {
  onSuccess?: (data: TJobPostList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    is_open?: boolean;
  };
  enabled?: boolean;
};

const useJobPostList = (props?: TUseJobPostList) => {
  const useJobPostListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TJobPostList[]>>(`/cms/job-posts`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.is_open !== undefined && { is_open: props.params.is_open }),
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
    queryKey: ['useJobPostList', props?.params],
    queryFn: useJobPostListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useJobPostList;
