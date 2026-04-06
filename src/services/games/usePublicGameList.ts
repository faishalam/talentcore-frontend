import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TGameList } from './types';

const usePublicGameList = () => {
  const usePublicGameListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TGameList[]>>(`/games`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['usePublicGameList'],
    queryFn: usePublicGameListFn,
  });

  return { ...query };
};

export default usePublicGameList;
