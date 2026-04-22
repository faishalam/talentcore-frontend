import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TSponsorForm } from '@/app/(private)/admin/sponsors/[id]/validator';

type TUseSponsorCreateProps = {
  onSuccess?: (data: TSponsorForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useSponsorCreate = (props?: TUseSponsorCreateProps) => {
  const useSponsorCreateFn = async (payload: TSponsorForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TSponsorForm>>(
        `/cms/sponsors`,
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
    mutationKey: ['useSponsorCreate'],
    mutationFn: useSponsorCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useSponsorCreate;
