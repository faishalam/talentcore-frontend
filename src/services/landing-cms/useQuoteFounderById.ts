import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingQuoteFounderCms } from './types';

type TProps = { params: { id?: string | null } };

const useQuoteFounderById = (props?: TProps) => {
  const fn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingQuoteFounderCms>>(
        `/cms/landing/quote-founders/${props?.params?.id}`,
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
    queryKey: ['useQuoteFounderById', props?.params?.id],
    queryFn: fn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '',
  });

  return { ...query };
};

export default useQuoteFounderById;
