import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseDeleteAchievement = {
  onSuccess?: (data: null) => void;
  onError?: (error: unknown) => void;
};

const useDeleteAchievement = (props?: TUseDeleteAchievement) => {
  const useDeleteAchievementFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(`/cms/achievements/${id}`);

      if (response.status !== 200) return;

      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useDeleteAchievement'],
    mutationFn: useDeleteAchievementFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useDeleteAchievement;
