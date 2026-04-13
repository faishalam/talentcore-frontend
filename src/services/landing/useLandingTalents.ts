import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseWithMeta } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTalentList } from '../talents/types';

type TUseLandingTalentsProps = {
  onSuccess?: (data: TResponseWithMeta<TTalentList>) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    game?: string;
  };
};

const useLandingTalents = (props?: TUseLandingTalentsProps) => {
  const useLandingTalentsFn = async () => {
    try {
      const response = await HeroServices.get<TResponseWithMeta<TTalentList>>(`/landing/talents`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.game && { game: props.params.game }),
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
    queryKey: ['useLandingTalents', props?.params],
    queryFn: useLandingTalentsFn,
    enabled: !!props?.params,
  });

  return { ...query };
};

export default useLandingTalents;
