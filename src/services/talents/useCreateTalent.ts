import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTalentForm } from '@/app/(private)/admin/talents/[id]/validator';

type TUseCreateTalent = {
  onSuccess?: (data: TTalentForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateTalent = (props?: TUseCreateTalent) => {
  const useCreateTalentFn = async (payload: TTalentForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TTalentForm>>(`/cms/talents`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateTalent'],
    mutationFn: useCreateTalentFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateTalent;
