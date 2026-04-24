import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TAdvantageItemForm } from '@/app/(private)/admin/landing-headlines/validator';
import { TLandingAdvantageItemCms } from './types';

type TUseAdvantageItemUpdate = {
  onSuccess?: (data: TLandingAdvantageItemCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useAdvantageItemUpdate = (props?: TUseAdvantageItemUpdate) => {
  const useAdvantageItemUpdateFn = async ({
    advantageId,
    itemId,
    payload,
  }: {
    advantageId: string;
    itemId: string;
    payload: Partial<TAdvantageItemForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TLandingAdvantageItemCms>>(
        `/cms/landing/advantages/${advantageId}/items/${itemId}`,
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
    mutationKey: ['useAdvantageItemUpdate'],
    mutationFn: useAdvantageItemUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useAdvantageItemUpdate;
