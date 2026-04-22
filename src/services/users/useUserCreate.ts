import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TUserDetail } from './types';
import { TUserCreateForm } from '@/app/(private)/admin/users/[id]/validator';

type TUseUserCreateProps = {
  onSuccess?: (data: TUserDetail) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useUserCreate = (props?: TUseUserCreateProps) => {
  const useUserCreateFn = async (payload: TUserCreateForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TUserDetail>>(`/cms/users`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useUserCreate'],
    mutationFn: useUserCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useUserCreate;
