import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TUserStatistics } from './types';

const useUserStatistics = () => {
  const useUserStatisticsFn = async () => {
    try {
      const response =
        await HeroServices.get<TResponseType<TUserStatistics>>(`/cms/users/statistics`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useUserStatistics'],
    queryFn: useUserStatisticsFn,
    retry: false,
    enabled: true,
  });

  return { ...query };
};

export default useUserStatistics;
