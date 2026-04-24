import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TFoundationForm } from '@/app/(private)/admin/landing-foundations/validator';
import { TLandingFoundationCms } from './types';

type TUseFoundationUpdate = {
  onSuccess?: (data: TLandingFoundationCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useFoundationUpdate = (props?: TUseFoundationUpdate) => {
  const useFoundationUpdateFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<Omit<TFoundationForm, 'core_values'>>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TLandingFoundationCms>>(
        `/cms/landing/foundations/${id}`,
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
    mutationKey: ['useFoundationUpdate'],
    mutationFn: useFoundationUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useFoundationUpdate;
