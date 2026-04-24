import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingFoundation } from './types';

type TUseLandingFoundation = {
  params?: {
    lang?: string;
  };
};

const useLandingFoundation = (props?: TUseLandingFoundation) => {
  const useLandingFoundationFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingFoundation>>(
        `/landing/foundation`,
        {
          params: {
            ...(props?.params?.lang && { lang: props.params.lang }),
          },
        },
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
    queryKey: ['useLandingFoundation', props?.params?.lang],
    queryFn: useLandingFoundationFn,
    enabled: true,
    retry: false,
  });

  return { ...query };
};

export default useLandingFoundation;
