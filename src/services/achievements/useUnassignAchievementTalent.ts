import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseUnassignAchievementTalent = {
  onSuccess?: (data: null) => void;
  onError?: (error: unknown) => void;
};

const useUnassignAchievementTalent = (props?: TUseUnassignAchievementTalent) => {
  const useUnassignAchievementTalentFn = async ({
    achievementId,
    talentId,
  }: {
    achievementId: string;
    talentId: string;
  }) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(
        `/cms/achievements/${achievementId}/talents/${talentId}`,
      );

      if (response.status !== 200) return;

      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useUnassignAchievementTalent'],
    mutationFn: useUnassignAchievementTalentFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUnassignAchievementTalent;
