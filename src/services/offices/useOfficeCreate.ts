import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TOfficeForm } from '@/app/(private)/admin/offices/[id]/validator';
import { TOfficeDetail } from './types';

type TUseOfficeCreateProps = {
  onSuccess?: (data: TOfficeDetail) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useOfficeCreate = (props?: TUseOfficeCreateProps) => {
  const useOfficeCreateFn = async (payload: TOfficeForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TOfficeDetail>>(
        `/cms/offices`,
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
    mutationKey: ['useOfficeCreate'],
    mutationFn: useOfficeCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useOfficeCreate;
