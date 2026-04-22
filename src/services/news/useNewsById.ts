import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TNewSList } from './types';

type TUseNewsByIdProps = {
  onSuccess?: (data: TNewSList) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    id?: string | null;
  };
};

const useNewsById = (props?: TUseNewsByIdProps) => {
  const useNewsByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TNewSList>>(
        `/cms/news/${props?.params?.id}`,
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
    queryKey: ['useNewsById', props?.params?.id],
    queryFn: useNewsByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useNewsById;
