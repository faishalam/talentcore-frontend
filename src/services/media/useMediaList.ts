import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TMediaList } from './types';

type TUseMediaList = {
  onSuccess?: (data: TMediaList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    type?: string;
  };
  enabled?: boolean;
};

const useMediaList = (props?: TUseMediaList) => {
  const useMediaListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TMediaList[]>>(`/cms/media`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.type && { type: props.params.type }),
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
    queryKey: ['useMediaList', props?.params],
    queryFn: useMediaListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useMediaList;
