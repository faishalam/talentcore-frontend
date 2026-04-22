import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TInquiriesList } from './types';

type TUseInquiriesListProps = {
  onSuccess?: (data: TInquiriesList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    is_read?: boolean;
  };
  enabled?: boolean;
};

const useInquiriesList = (props?: TUseInquiriesListProps) => {
  const useInquiriesListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TInquiriesList[]>>(`/cms/inquiries`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.is_read !== undefined && { is_read: props.params.is_read }),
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
    queryKey: ['useInquiriesList', props?.params],
    queryFn: useInquiriesListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useInquiriesList;
