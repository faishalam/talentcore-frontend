import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TGameRoleForm } from '@/app/(private)/admin/games/[id]/validator';

type TUseCreateGameRole = {
  onSuccess?: (data: TGameRoleForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateGameRole = (props?: TUseCreateGameRole) => {
  const useCreateGameRoleFn = async (payload: TGameRoleForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TGameRoleForm>>(
        `/cms/game-roles`,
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
    mutationKey: ['useCreateGameRole'],
    mutationFn: useCreateGameRoleFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateGameRole;
