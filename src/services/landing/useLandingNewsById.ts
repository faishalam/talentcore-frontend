import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingNewsDetail } from './types';

type TUseLandingNewsByIdProps = {
  onSuccess?: (data: TLandingNewsDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useLandingNewsById = (props?: TUseLandingNewsByIdProps) => {
  const useLandingNewsByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingNewsDetail>>(
        `/landing/news/${props?.params?.id}`,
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
    queryKey: ['useLandingNewsById', props?.params?.id],
    queryFn: useLandingNewsByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useLandingNewsById;
