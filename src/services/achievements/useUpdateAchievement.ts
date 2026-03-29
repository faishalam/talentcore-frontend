import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TAchievementForm } from '@/app/(private)/admin/achievements/[id]/validator';

type TUseUpdateAchievement = {
  onSuccess?: (data: TAchievementForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateAchievement = (props?: TUseUpdateAchievement) => {
  const useUpdateAchievementFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TAchievementForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TAchievementForm>>(
        `/cms/achievements/${id}`,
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
    mutationKey: ['useUpdateAchievement'],
    mutationFn: useUpdateAchievementFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateAchievement;
