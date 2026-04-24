import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TCoreValueForm } from '@/app/(private)/admin/landing-foundations/validator';
import { TLandingCoreValueCms } from './types';

type TUseCoreValueCreate = {
  onSuccess?: (data: TLandingCoreValueCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useCoreValueCreate = (props?: TUseCoreValueCreate) => {
  const useCoreValueCreateFn = async ({
    foundationId,
    payload,
  }: {
    foundationId: string;
    payload: TCoreValueForm;
  }) => {
    try {
      const response = await HeroServices.post<TResponseType<TLandingCoreValueCms>>(
        `/cms/landing/foundations/${foundationId}/core-values`,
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
    mutationKey: ['useCoreValueCreate'],
    mutationFn: useCoreValueCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useCoreValueCreate;
