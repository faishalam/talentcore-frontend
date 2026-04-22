import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseTalentDeleteProps = {
  onSuccess?: (data: null) => void;
  onError?: (error: unknown) => void;
};

const useTalentDelete = (props?: TUseTalentDeleteProps) => {
  const useTalentDeleteFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(`/cms/talents/${id}`);

      if (response.status !== 200) return;

      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useTalentDelete'],
    mutationFn: useTalentDeleteFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useTalentDelete;
