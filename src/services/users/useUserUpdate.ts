import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TUserDetail } from './types';
import { TUserUpdateForm } from '@/app/(private)/admin/users/[id]/validator';

type TUseUserUpdateProps = {
  onSuccess?: (data: TUserDetail) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useUserUpdate = (props?: TUseUserUpdateProps) => {
  const useUserUpdateFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TUserUpdateForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TUserDetail>>(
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
    mutationKey: ['useUserUpdate'],
    mutationFn: useUserUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useUserUpdate;
