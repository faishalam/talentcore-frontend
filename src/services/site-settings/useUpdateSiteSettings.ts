import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TSiteSettings } from './types';

type TUseUpdateSiteSettings = {
  onSuccess?: (data: TSiteSettings) => void;
  onError?: (error: unknown) => void;
};

const useUpdateSiteSettings = (props?: TUseUpdateSiteSettings) => {
  const useUpdateSiteSettingsFn = async (payload: Partial<TSiteSettings>) => {
    try {
      const response = await HeroServices.patch<TResponseType<TSiteSettings>>(
        `/cms/site-settings`,
        payload,
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useUpdateSiteSettings'],
    mutationFn: useUpdateSiteSettingsFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateSiteSettings;
