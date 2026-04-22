import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TDashboardOverview } from './types';

const useDashboardOverview = () => {
  const useDashboardOverviewFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TDashboardOverview>>(
        `/cms/dashboard/overview`,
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
    queryKey: ['useDashboardOverview'],
    queryFn: useDashboardOverviewFn,
    retry: false,
    enabled: true,
  });

  return { ...query };
};

export default useDashboardOverview;
