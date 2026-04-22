import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TUserDetail } from './types';

type TUseUserByIdProps = {
  onSuccess?: (data: TUserDetail) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    id?: string | null;
  };
};

const useUserById = (props?: TUseUserByIdProps) => {
  const useUserByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TUserDetail>>(
        `/cms/users/${props?.params?.id}`,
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
    queryKey: ['useUserById', props?.params?.id],
    queryFn: useUserByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useUserById;
