import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TAchievementForm } from '@/app/(private)/admin/achievements/[id]/validator';

type TUseCreateAchievement = {
  onSuccess?: (data: TAchievementForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateAchievement = (props?: TUseCreateAchievement) => {
  const useCreateAchievementFn = async (payload: TAchievementForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TAchievementForm>>(
        `/cms/achievements`,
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
    mutationKey: ['useCreateAchievement'],
    mutationFn: useCreateAchievementFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateAchievement;
