import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTalentForm } from '@/app/(private)/admin/talents/[id]/validator';

type TUseUpdateTalent = {
  onSuccess?: (data: TTalentForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateTalent = (props?: TUseUpdateTalent) => {
  const useUpdateTalentFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TTalentForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TTalentForm>>(
        `/cms/talents/${id}`,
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
    mutationKey: ['useUpdateTalent'],
    mutationFn: useUpdateTalentFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateTalent;
