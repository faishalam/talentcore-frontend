import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TOfficeForm } from '@/app/(private)/admin/offices/[id]/validator';

type TUseCreateOffice = {
  onSuccess?: (data: TOfficeForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateOffice = (props?: TUseCreateOffice) => {
  const useCreateOfficeFn = async (payload: TOfficeForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TOfficeForm>>(`/cms/offices`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateOffice'],
    mutationFn: useCreateOfficeFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateOffice;
