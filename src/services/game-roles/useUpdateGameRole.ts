import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TGameRoleForm } from '@/app/(private)/admin/games/[id]/validator';

type TUseUpdateGameRole = {
  onSuccess?: (data: TGameRoleForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateGameRole = (props?: TUseUpdateGameRole) => {
  const useUpdateGameRoleFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TGameRoleForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TGameRoleForm>>(
        `/cms/game-roles/${id}`,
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
    mutationKey: ['useUpdateGameRole'],
    mutationFn: useUpdateGameRoleFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateGameRole;
