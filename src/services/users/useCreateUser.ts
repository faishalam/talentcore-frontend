import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TUserForm } from '@/app/(private)/admin/users/[id]/validator';

type TUseCreateUser = {
  onSuccess?: (data: TUserForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateUser = (props?: TUseCreateUser) => {
  const useCreateUserFn = async (payload: TUserForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TUserForm>>(`/cms/users`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateUser'],
    mutationFn: useCreateUserFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateUser;
