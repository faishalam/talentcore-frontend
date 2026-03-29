import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TNewsForm } from '@/app/(private)/admin/news/[id]/validator';

type TUseUpdateNews = {
  onSuccess?: (data: TNewsForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateNews = (props?: TUseUpdateNews) => {
  const useUpdateNewsFn = async ({ id, payload }: { id: string; payload: Partial<TNewsForm> }) => {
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
    mutationKey: ['useUpdateNews'],
    mutationFn: useUpdateNewsFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateNews;
