import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TSponsorForm } from '@/app/(private)/admin/sponsors/[id]/validator';

type TUseSponsorUpdateProps = {
  onSuccess?: (data: TSponsorForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useSponsorUpdate = (props?: TUseSponsorUpdateProps) => {
  const useSponsorUpdateFn = async ({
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
    mutationKey: ['useSponsorUpdate'],
    mutationFn: useSponsorUpdateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useSponsorUpdate;
