import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TApplicationList } from './types';

type TUseApplicationList = {
  onSuccess?: (data: TApplicationList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    type?: string;
    status?: string;
    job_post_id?: string;
  };
  enabled?: boolean;
};

const useApplicationList = (props?: TUseApplicationList) => {
  const useApplicationListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TApplicationList[]>>(
        `/cms/applications`,
        {
          params: {
            page: props?.params?.page,
            limit: props?.params?.limit,
            ...(props?.params?.search && { search: props.params.search }),
            ...(props?.params?.type && { type: props.params.type }),
            ...(props?.params?.status && { status: props.params.status }),
            ...(props?.params?.job_post_id && { job_post_id: props.params.job_post_id }),
          },
        },
      );

      if (response.status !== 200) return;

      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useApplicationList', props?.params],
    queryFn: useApplicationListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useApplicationList;
