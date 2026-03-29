import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TProgramForm } from '@/app/(private)/admin/programs/[id]/validator';

type TUseCreateProgram = {
  onSuccess?: (data: TProgramForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateProgram = (props?: TUseCreateProgram) => {
  const useCreateProgramFn = async (payload: TProgramForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TProgramForm>>(
        `/cms/programs`,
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
    mutationKey: ['useCreateProgram'],
    mutationFn: useCreateProgramFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateProgram;
