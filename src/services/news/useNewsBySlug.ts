import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TNewsDetail } from './types';

type TUseNewsBySlug = {
  onSuccess?: (data: TNewsDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    slug?: string | null;
  };
};

const useNewsBySlug = (props?: TUseNewsBySlug) => {
  const useNewsBySlugFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TNewsDetail>>(
        `/news/${props?.params?.slug}`,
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
    queryKey: ['useNewsBySlug', props?.params?.slug],
    queryFn: useNewsBySlugFn,
    retry: false,
    enabled: !!props?.params?.slug && props?.params?.slug !== '' && props?.params?.slug !== null,
  });

  return { ...query };
};

export default useNewsBySlug;
