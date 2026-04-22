import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TOfficeStatistics } from './types';

const useOfficeStatistics = () => {
  const useOfficeStatisticsFn = async () => {
    try {
      const response =
        await HeroServices.get<TResponseType<TOfficeStatistics>>(`/cms/offices/statistics`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useOfficeStatistics'],
    queryFn: useOfficeStatisticsFn,
    retry: false,
    enabled: true,
  });

  return { ...query };
};

export default useOfficeStatistics;
