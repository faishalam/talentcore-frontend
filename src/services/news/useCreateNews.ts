import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TNewsForm } from '@/app/(private)/admin/news/[id]/validator';

type TUseCreateNews = {
  onSuccess?: (data: TNewsForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateNews = (props?: TUseCreateNews) => {
  const useCreateNewsFn = async (payload: TNewsForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TNewsForm>>(`/cms/news`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateNews'],
    mutationFn: useCreateNewsFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateNews;
