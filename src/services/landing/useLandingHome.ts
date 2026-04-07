import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingHome } from './types';

const useLandingHome = () => {
  const useLandingHomeFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingHome>>(`/landing/home`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useLandingHome'],
    queryFn: useLandingHomeFn,
    enabled: true,
    retry: false,
  });

  return { ...query };
};

export default useLandingHome;
