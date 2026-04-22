import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TSponsorStatistics } from './types';

const useSponsorStatistics = () => {
  const useSponsorStatisticsFn = async () => {
    try {
      const response =
        await HeroServices.get<TResponseType<TSponsorStatistics>>(`/cms/sponsors/statistics`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useSponsorStatistics'],
    queryFn: useSponsorStatisticsFn,
    retry: false,
    enabled: true,
  });

  return { ...query };
};

export default useSponsorStatistics;
