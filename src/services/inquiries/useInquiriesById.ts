import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TInquiriesDetail } from './types';

type TUseInquiriesByIdProps = {
  onSuccess?: (data: TInquiriesDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useInquiriesById = (props?: TUseInquiriesByIdProps) => {
  const useInquiriesByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TInquiriesDetail>>(
        `/cms/inquiries/${props?.params?.id}`,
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
    queryKey: ['useInquiriesById', props?.params?.id],
    queryFn: useInquiriesByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useInquiriesById;
