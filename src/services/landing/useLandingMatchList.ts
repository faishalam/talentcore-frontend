import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingMatchListItem } from './types';

type TUseLandingMatchListProps = {
  onSuccess?: (data: TLandingMatchListItem[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    status?: 'live' | 'upcoming' | 'past';
  };
  enabled?: boolean;
};

const useLandingMatchList = (props?: TUseLandingMatchListProps) => {
  const useLandingMatchListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingMatchListItem[]>>(
        `/landing/matches/list`,
        {
          params: {
            page: props?.params?.page,
            limit: props?.params?.limit,
            ...(props?.params?.status && { status: props.params.status }),
          },
        },
      );

      if (response.status !== 200) return;

      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useLandingMatchList', props?.params],
    queryFn: useLandingMatchListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useLandingMatchList;
