import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TSponsorForm } from '@/app/(private)/admin/sponsors/[id]/validator';

type TUseCreateSponsor = {
  onSuccess?: (data: TSponsorForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateSponsor = (props?: TUseCreateSponsor) => {
  const useCreateSponsorFn = async (payload: TSponsorForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TSponsorForm>>(
        `/cms/sponsors`,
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
    mutationKey: ['useCreateSponsor'],
    mutationFn: useCreateSponsorFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateSponsor;
