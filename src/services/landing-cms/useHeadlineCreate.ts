import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { THeadlineForm } from '@/app/(private)/admin/landing-headlines/validator';
import { TLandingHeadlineCms } from './types';

type TUseHeadlineCreate = {
  onSuccess?: (data: TLandingHeadlineCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useHeadlineCreate = (props?: TUseHeadlineCreate) => {
  const useHeadlineCreateFn = async (payload: THeadlineForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TLandingHeadlineCms>>(
        `/cms/landing/headlines`,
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
    mutationKey: ['useHeadlineCreate'],
    mutationFn: useHeadlineCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useHeadlineCreate;
