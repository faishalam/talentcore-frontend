import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TFaqList } from './types';

type TUseFaqListProps = {
  onSuccess?: (data: TResponseType<TFaqList[]>) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
  };
  enabled?: boolean;
};

const useFaqList = (props?: TUseFaqListProps) => {
  const useFaqListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TFaqList[]>>(`/cms/faqs`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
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

  const query = useQuery({
    queryKey: ['useFaqList', props?.params],
    queryFn: useFaqListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useFaqList;
