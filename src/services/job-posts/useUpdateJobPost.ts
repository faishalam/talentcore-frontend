import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TJobPostForm } from '@/app/(private)/admin/job-posts/[id]/validator';

type TUseUpdateJobPost = {
  onSuccess?: (data: TJobPostForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateJobPost = (props?: TUseUpdateJobPost) => {
  const useUpdateJobPostFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TJobPostForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TJobPostForm>>(
        `/cms/job-posts/${id}`,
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
    mutationKey: ['useUpdateJobPost'],
    mutationFn: useUpdateJobPostFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateJobPost;
