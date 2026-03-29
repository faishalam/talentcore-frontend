import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TAchievementDetail } from './types';

type TUseAchievementById = {
  onSuccess?: (data: TAchievementDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useAchievementById = (props?: TUseAchievementById) => {
  const useAchievementByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TAchievementDetail>>(
        `/cms/achievements/${props?.params?.id}`,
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
    queryKey: ['useAchievementById', props?.params?.id],
    queryFn: useAchievementByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useAchievementById;
