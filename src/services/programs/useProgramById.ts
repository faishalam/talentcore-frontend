import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TProgramDetail } from './types';

type TUseProgramById = {
  onSuccess?: (data: TProgramDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useProgramById = (props?: TUseProgramById) => {
  const useProgramByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TProgramDetail>>(
        `/cms/programs/${props?.params?.id}`,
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
    queryKey: ['useProgramById', props?.params?.id],
    queryFn: useProgramByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useProgramById;
