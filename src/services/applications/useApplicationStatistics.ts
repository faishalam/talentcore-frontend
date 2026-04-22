import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TAppilcationStatistics } from './types';

const useApplicationStatistics = () => {
  const useApplicationStatisticsFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TAppilcationStatistics>>(
        `/cms/applications/statistics`,
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useApplicationStatistics'],
    queryFn: useApplicationStatisticsFn,
    retry: false,
    enabled: true,
  });

  return { ...query };
};

export default useApplicationStatistics;
