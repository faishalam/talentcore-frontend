import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TMatchDetail } from './types';

type TUseMatchByIdProps = {
  onSuccess?: (data: TMatchDetail) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    id?: string | null;
  };
};

const useMatchById = (props?: TUseMatchByIdProps) => {
  const useMatchByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TMatchDetail>>(
        `/cms/matches/${props?.params?.id}`,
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
    queryKey: ['useMatchById', props?.params?.id],
    queryFn: useMatchByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useMatchById;
