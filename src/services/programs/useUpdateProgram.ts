import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TProgramForm } from '@/app/(private)/admin/programs/[id]/validator';

type TUseUpdateProgram = {
  onSuccess?: (data: TProgramForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateProgram = (props?: TUseUpdateProgram) => {
  const useUpdateProgramFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TProgramForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TProgramForm>>(
        `/cms/programs/${id}`,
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
    mutationKey: ['useUpdateProgram'],
    mutationFn: useUpdateProgramFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateProgram;
