import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TAdvantageForm } from '@/app/(private)/admin/landing-headlines/validator';
import { TLandingAdvantageCms } from './types';

type TUseAdvantageCreate = {
  onSuccess?: (data: TLandingAdvantageCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useAdvantageCreate = (props?: TUseAdvantageCreate) => {
  const useAdvantageCreateFn = async (payload: TAdvantageForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TLandingAdvantageCms>>(
        `/cms/landing/advantages`,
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
    mutationKey: ['useAdvantageCreate'],
    mutationFn: useAdvantageCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useAdvantageCreate;
