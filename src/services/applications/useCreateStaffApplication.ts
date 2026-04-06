import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TStaffApplicationForm } from '@/app/(public)/career/staff/validator';

type TUseCreateStaffApplication = {
  onSuccess?: (data: TStaffApplicationForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateStaffApplication = (props?: TUseCreateStaffApplication) => {
  const useCreateStaffApplicationFn = async (payload: TStaffApplicationForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TStaffApplicationForm>>(
        `/applications`,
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
    mutationKey: ['useCreateStaffApplication'],
    mutationFn: useCreateStaffApplicationFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateStaffApplication;
