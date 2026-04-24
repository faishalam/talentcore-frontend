import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseCoreValueDelete = {
  onSuccess?: (data: null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useCoreValueDelete = (props?: TUseCoreValueDelete) => {
  const useCoreValueDeleteFn = async ({
    foundationId,
    valueId,
  }: {
    foundationId: string;
    valueId: string;
  }) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(
        `/cms/landing/foundations/${foundationId}/core-values/${valueId}`,
      );
      if (response.status !== 200) return;
      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCoreValueDelete'],
    mutationFn: useCoreValueDeleteFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useCoreValueDelete;
