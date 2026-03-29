import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TOfficeList } from './types';

type TUseOfficeList = {
  onSuccess?: (data: TOfficeList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    city?: string;
    is_active?: boolean;
  };
  enabled?: boolean;
};

const useOfficeList = (props?: TUseOfficeList) => {
  const useOfficeListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TOfficeList[]>>(`/cms/offices`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.city && { city: props.params.city }),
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
    queryKey: ['useOfficeList', props?.params],
    queryFn: useOfficeListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useOfficeList;
