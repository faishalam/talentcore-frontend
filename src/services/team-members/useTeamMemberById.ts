import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTeamMemberDetail } from './types';

type TUseTeamMemberById = {
  onSuccess?: (data: TTeamMemberDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useTeamMemberById = (props?: TUseTeamMemberById) => {
  const useTeamMemberByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTeamMemberDetail>>(
        `/cms/team-members/${props?.params?.id}`,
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
    queryKey: ['useTeamMemberById', props?.params?.id],
    queryFn: useTeamMemberByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useTeamMemberById;
