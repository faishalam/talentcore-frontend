import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TOfficeForm } from '@/app/(private)/admin/offices/[id]/validator';

type TUseUpdateOffice = {
  onSuccess?: (data: TOfficeForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateOffice = (props?: TUseUpdateOffice) => {
  const useUpdateOfficeFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TOfficeForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TOfficeForm>>(
        `/cms/offices/${id}`,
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
    mutationKey: ['useUpdateOffice'],
    mutationFn: useUpdateOfficeFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateOffice;
