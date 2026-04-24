import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { THeadlineForm } from '@/app/(private)/admin/landing-headlines/validator';
import { TLandingHeadlineCms } from './types';

type TUseHeadlineUpdate = {
  onSuccess?: (data: TLandingHeadlineCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useHeadlineUpdate = (props?: TUseHeadlineUpdate) => {
  const useHeadlineUpdateFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<THeadlineForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TLandingHeadlineCms>>(
        `/cms/landing/headlines/${id}`,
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
    mutationKey: ['useHeadlineUpdate'],
    mutationFn: useHeadlineUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useHeadlineUpdate;
