import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TInquiryDetail } from './types';

type TUseInquiryById = {
  onSuccess?: (data: TInquiryDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useInquiryById = (props?: TUseInquiryById) => {
  const useInquiryByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TInquiryDetail>>(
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
    queryKey: ['useInquiryById', props?.params?.id],
    queryFn: useInquiryByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useInquiryById;
