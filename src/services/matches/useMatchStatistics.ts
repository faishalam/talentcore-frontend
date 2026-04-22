import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TMatchStatistics } from './types';

const useMatchStatistics = () => {
  const useMatchStatisticsFn = async () => {
    try {
      const response =
        await HeroServices.get<TResponseType<TMatchStatistics>>(`/cms/matches/statistics`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useMatchStatistics'],
    queryFn: useMatchStatisticsFn,
    retry: false,
    enabled: true,
  });

  return { ...query };
};

export default useMatchStatistics;
