import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TUserForm } from '@/app/(private)/admin/users/[id]/validator';

type TUseUpdateUser = {
  onSuccess?: (data: TUserForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateUser = (props?: TUseUpdateUser) => {
  const useUpdateUserFn = async ({ id, payload }: { id: string; payload: Partial<TUserForm> }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TUserForm>>(
        `/cms/users/${id}`,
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
    mutationKey: ['useUpdateUser'],
    mutationFn: useUpdateUserFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateUser;
