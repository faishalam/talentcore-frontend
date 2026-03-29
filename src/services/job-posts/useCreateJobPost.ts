import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TJobPostForm } from '@/app/(private)/admin/job-posts/[id]/validator';

type TUseCreateJobPost = {
  onSuccess?: (data: TJobPostForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateJobPost = (props?: TUseCreateJobPost) => {
  const useCreateJobPostFn = async (payload: TJobPostForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TJobPostForm>>(
        `/cms/job-posts`,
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
    mutationKey: ['useCreateJobPost'],
    mutationFn: useCreateJobPostFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateJobPost;
