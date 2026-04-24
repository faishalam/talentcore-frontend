import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TFoundationForm } from '@/app/(private)/admin/landing-foundations/validator';
import { TLandingFoundationCms } from './types';

type TUseFoundationCreate = {
  onSuccess?: (data: TLandingFoundationCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useFoundationCreate = (props?: TUseFoundationCreate) => {
  const useFoundationCreateFn = async (payload: TFoundationForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TLandingFoundationCms>>(
        `/cms/landing/foundations`,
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
    mutationKey: ['useFoundationCreate'],
    mutationFn: useFoundationCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useFoundationCreate;
