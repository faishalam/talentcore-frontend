import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingMatches } from './types';

const useLandingMatches = () => {
  const useLandingMatchesFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingMatches>>(`/landing/matches`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useLandingMatches'],
    queryFn: useLandingMatchesFn,
    enabled: true,
    retry: false,
    refetchInterval: 2000,
  });

  return { ...query };
};

export default useLandingMatches;
