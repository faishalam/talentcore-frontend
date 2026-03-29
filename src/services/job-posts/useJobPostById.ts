import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TJobPostDetail } from './types';

type TUseJobPostById = {
  onSuccess?: (data: TJobPostDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useJobPostById = (props?: TUseJobPostById) => {
  const useJobPostByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TJobPostDetail>>(
        `/cms/job-posts/${props?.params?.id}`,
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
    queryKey: ['useJobPostById', props?.params?.id],
    queryFn: useJobPostByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useJobPostById;
