import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingOffices } from './types';

type TUseLandingOfficesProps = {
  onSuccess?: (data: TLandingOffices) => void;
  onError?: (error: unknown) => void;
  enabled?: boolean;
};

const useLandingOffices = (props?: TUseLandingOfficesProps) => {
  const useLandingOfficesFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingOffices>>(`/landing/offices`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useLandingOffices'],
    queryFn: useLandingOfficesFn,
    enabled: props?.enabled ?? true,
  });

  return { ...query };
};

export default useLandingOffices;
