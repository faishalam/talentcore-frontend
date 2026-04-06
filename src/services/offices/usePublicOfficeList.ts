import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TOfficeList } from './types';

const usePublicOfficeList = () => {
  const usePublicOfficeListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TOfficeList[]>>(`/offices`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['usePublicOfficeList'],
    queryFn: usePublicOfficeListFn,
  });

  return { ...query };
};

export default usePublicOfficeList;
