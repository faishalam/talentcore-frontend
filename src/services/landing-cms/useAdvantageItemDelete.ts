import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseAdvantageItemDelete = {
  onSuccess?: (data: null) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useAdvantageItemDelete = (props?: TUseAdvantageItemDelete) => {
  const useAdvantageItemDeleteFn = async ({
    advantageId,
    itemId,
  }: {
    advantageId: string;
    itemId: string;
  }) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(
        `/cms/landing/advantages/${advantageId}/items/${itemId}`,
      );
      if (response.status !== 200) return;
      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useAdvantageItemDelete'],
    mutationFn: useAdvantageItemDeleteFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useAdvantageItemDelete;
