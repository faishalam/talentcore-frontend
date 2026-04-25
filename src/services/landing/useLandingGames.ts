import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingGame } from './types';

type TUseLandingGameProps = {
  onSuccess?: (data: TLandingGame[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
  };
};

const useLandingGame = (props?: TUseLandingGameProps) => {
  const useLandingGameFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingGame[]>>(`/landing/games`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
        },
      });

      if (response.status !== 200) return;

      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useLandingGame', props?.params],
    queryFn: useLandingGameFn,
    enabled: !!props?.params,
  });

  return { ...query };
};

export default useLandingGame;
