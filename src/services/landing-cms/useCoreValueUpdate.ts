import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TCoreValueForm } from '@/app/(private)/admin/landing-foundations/validator';
import { TLandingCoreValueCms } from './types';

type TUseCoreValueUpdate = {
  onSuccess?: (data: TLandingCoreValueCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useCoreValueUpdate = (props?: TUseCoreValueUpdate) => {
  const useCoreValueUpdateFn = async ({
    foundationId,
    valueId,
    payload,
  }: {
    foundationId: string;
    valueId: string;
    payload: Partial<TCoreValueForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TLandingCoreValueCms>>(
        `/cms/landing/foundations/${foundationId}/core-values/${valueId}`,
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
    mutationKey: ['useCoreValueUpdate'],
    mutationFn: useCoreValueUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useCoreValueUpdate;
