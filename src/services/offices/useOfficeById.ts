import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TOfficeDetail } from './types';

type TUseOfficeByIdProps = {
  onSuccess?: (data: TOfficeDetail) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    id?: string | null;
  };
};

const useOfficeById = (props?: TUseOfficeByIdProps) => {
  const useOfficeByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TOfficeDetail>>(
        `/cms/offices/${props?.params?.id}`,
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
    queryKey: ['useOfficeById', props?.params?.id],
    queryFn: useOfficeByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useOfficeById;
