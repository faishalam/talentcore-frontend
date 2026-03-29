import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseAssignAchievementTalent = {
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
};

const useAssignAchievementTalent = (props?: TUseAssignAchievementTalent) => {
  const useAssignAchievementTalentFn = async ({
    achievementId,
    talentId,
  }: {
    achievementId: string;
    talentId: string;
  }) => {
    try {
      const response = await HeroServices.post<TResponseType<unknown>>(
        `/cms/achievements/${achievementId}/talents/${talentId}`,
        {},
      );

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useAssignAchievementTalent'],
    mutationFn: useAssignAchievementTalentFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useAssignAchievementTalent;
