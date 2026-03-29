import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TSponsorList } from './types';

type TUseSponsorList = {
  onSuccess?: (data: TSponsorList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    type?: string;
    is_active?: boolean;
  };
  enabled?: boolean;
};

const useSponsorList = (props?: TUseSponsorList) => {
  const useSponsorListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TSponsorList[]>>(`/cms/sponsors`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.type && { type: props.params.type }),
          ...(props?.params?.is_active !== undefined && { is_active: props.params.is_active }),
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
    queryKey: ['useSponsorList', props?.params],
    queryFn: useSponsorListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useSponsorList;
