import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TApplicationDetail } from './types';

type TUseApplicationByIdProps = {
  onSuccess?: (data: TApplicationDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useApplicationById = (props?: TUseApplicationByIdProps) => {
  const useApplicationByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TApplicationDetail>>(
        `/cms/applications/${props?.params?.id}`,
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
    queryKey: ['useApplicationById', props?.params?.id],
    queryFn: useApplicationByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useApplicationById;
