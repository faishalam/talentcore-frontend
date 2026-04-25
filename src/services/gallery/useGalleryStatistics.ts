import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TGalleryStatistics } from './types';

const useGalleryStatistics = () => {
  const useGalleryStatisticsFn = async () => {
    try {
      const response =
        await HeroServices.get<TResponseType<TGalleryStatistics>>(`/cms/galleries/statistics`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useGalleryStatistics'],
    queryFn: useGalleryStatisticsFn,
    retry: false,
    enabled: true,
  });

  return { ...query };
};

export default useGalleryStatistics;
