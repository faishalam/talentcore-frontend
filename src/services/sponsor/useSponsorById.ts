import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TSponsorDetail } from './types';

type TUseSponsorByIdProps = {
  onSuccess?: (data: TSponsorDetail) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    id?: string | null;
  };
};

const useSponsorById = (props?: TUseSponsorByIdProps) => {
  const useSponsorByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TSponsorDetail>>(
        `/cms/sponsors/${props?.params?.id}`,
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
    queryKey: ['useSponsorById', props?.params?.id],
    queryFn: useSponsorByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useSponsorById;
