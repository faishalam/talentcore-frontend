import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TAdvantageItemForm } from '@/app/(private)/admin/landing-headlines/validator';
import { TLandingAdvantageItemCms } from './types';

type TUseAdvantageItemCreate = {
  onSuccess?: (data: TLandingAdvantageItemCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useAdvantageItemCreate = (props?: TUseAdvantageItemCreate) => {
  const useAdvantageItemCreateFn = async ({
    advantageId,
    payload,
  }: {
    advantageId: string;
    payload: TAdvantageItemForm;
  }) => {
    try {
      const response = await HeroServices.post<TResponseType<TLandingAdvantageItemCms>>(
        `/cms/landing/advantages/${advantageId}/items`,
        payload,
      );
      if (response.status !== 201) return;
      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useAdvantageItemCreate'],
    mutationFn: useAdvantageItemCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useAdvantageItemCreate;
