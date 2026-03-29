import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TProgramList } from './types';

type TUseProgramList = {
  onSuccess?: (data: TProgramList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    level?: number;
  };
  enabled?: boolean;
};

const useProgramList = (props?: TUseProgramList) => {
  const useProgramListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TProgramList[]>>(`/cms/programs`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.level && { level: props.params.level }),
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
    queryKey: ['useProgramList', props?.params],
    queryFn: useProgramListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useProgramList;
