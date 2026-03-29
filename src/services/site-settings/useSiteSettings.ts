import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TSiteSettings } from './types';

type TUseSiteSettings = {
  onSuccess?: (data: TSiteSettings) => void;
  onError?: (error: unknown) => void;
  enabled?: boolean;
};

const useSiteSettings = (props?: TUseSiteSettings) => {
  const useSiteSettingsFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TSiteSettings>>(`/cms/site-settings`);

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useSiteSettings'],
    queryFn: useSiteSettingsFn,
    enabled: props?.enabled ?? true,
  });

  return { ...query };
};

export default useSiteSettings;
