import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TAdvantageForm } from '@/app/(private)/admin/landing-headlines/validator';
import { TLandingAdvantageCms } from './types';

type TUseAdvantageUpdate = {
  onSuccess?: (data: TLandingAdvantageCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useAdvantageUpdate = (props?: TUseAdvantageUpdate) => {
  const useAdvantageUpdateFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<Omit<TAdvantageForm, 'items'>>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TLandingAdvantageCms>>(
        `/cms/landing/advantages/${id}`,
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
    mutationKey: ['useAdvantageUpdate'],
    mutationFn: useAdvantageUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useAdvantageUpdate;
