import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TSponsorForm } from '@/app/(private)/admin/sponsors/[id]/validator';

type TUseUpdateSponsor = {
  onSuccess?: (data: TSponsorForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateSponsor = (props?: TUseUpdateSponsor) => {
  const useUpdateSponsorFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TSponsorForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TSponsorForm>>(
        `/cms/sponsors/${id}`,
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
    mutationKey: ['useUpdateSponsor'],
    mutationFn: useUpdateSponsorFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateSponsor;
