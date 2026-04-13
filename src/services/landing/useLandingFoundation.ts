import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingFoundation } from './types';

const useLandingFoundation = () => {
  const useLandingFoundationFn = async () => {
    try {
      const response =
        await HeroServices.get<TResponseType<TLandingFoundation>>(`/landing/foundation`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useLandingFoundation'],
    queryFn: useLandingFoundationFn,
    enabled: true,
    retry: false,
  });

  return { ...query };
};

export default useLandingFoundation;
