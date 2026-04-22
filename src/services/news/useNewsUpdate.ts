import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TNewsForm } from '@/app/(private)/admin/news/[id]/validator';

type TUseNewsUpdateProps = {
  onSuccess?: (data: TNewsForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useNewsUpdate = (props?: TUseNewsUpdateProps) => {
  const useNewsUpdateFn = async ({ id, payload }: { id: string; payload: Partial<TNewsForm> }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TNewsForm>>(
        `/cms/news/${id}`,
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
    mutationKey: ['useNewsUpdate'],
    mutationFn: useNewsUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useNewsUpdate;
