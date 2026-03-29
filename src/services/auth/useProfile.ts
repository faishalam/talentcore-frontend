import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TUserProfile } from './types';

type TUseProfile = {
  onSuccess?: (data: TUserProfile) => void;
  onError?: (error: unknown) => void;
  enabled?: boolean;
};

const useProfile = (props?: TUseProfile) => {
  const useProfileFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TUserProfile>>(`/auth/me`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useProfile'],
    queryFn: useProfileFn,
    retry: false,
    enabled: props?.enabled ?? true,
  });

  return { ...query };
};

export default useProfile;
