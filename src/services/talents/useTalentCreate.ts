import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTalentForm } from '@/app/(private)/admin/talents/[id]/validator';

type TUseTalentCreateProps = {
  onSuccess?: (data: TTalentForm) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useTalentCreate = (props?: TUseTalentCreateProps) => {
  const useTalentCreateFn = async (payload: TTalentForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TTalentForm>>(`/cms/talents`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useTalentCreate'],
    mutationFn: useTalentCreateFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useTalentCreate;
