import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TFaqDetail } from './types';

type TUseFaqByIdProps = {
  onSuccess?: (data: TFaqDetail) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    id?: string | null;
  };
};

const useFaqById = (props?: TUseFaqByIdProps) => {
  const useFaqByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TFaqDetail>>(
        `/cms/faqs/${props?.params?.id}`,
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
    queryKey: ['useFaqById', props?.params?.id],
    queryFn: useFaqByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useFaqById;
