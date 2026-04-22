import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TUserList } from './types';

type TUseUserListProps = {
  onSuccess?: (data: TResponseType<TUserList[]>) => void;
  onError?: (error: NetworkAPIError) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
  };
  enabled?: boolean;
};

const useUserList = (props?: TUseUserListProps) => {
  const useUserListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TUserList[]>>(`/cms/users`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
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
    queryKey: ['useUserList', props?.params],
    queryFn: useUserListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useUserList;
