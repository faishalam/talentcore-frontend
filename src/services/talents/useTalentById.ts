import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTalentDetail } from './types';

type TUseTalentByIdProps = {
  onSuccess?: (data: TTalentDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id: string;
  };
};

const useTalentById = (props?: TUseTalentByIdProps) => {
  const useTalentByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTalentDetail>>(
        `/cms/talents/${props?.params?.id}`,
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
    queryKey: ['useTalentById', props?.params?.id],
    queryFn: useTalentByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useTalentById;
