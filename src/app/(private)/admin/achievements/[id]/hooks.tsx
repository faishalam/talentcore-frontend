'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useAchievementById from '@/services/achievements/useAchievementById';
import useCreateAchievement from '@/services/achievements/useCreateAchievement';
import useUpdateAchievement from '@/services/achievements/useUpdateAchievement';
import { achievementFormSchema, TAchievementForm } from './validator';

const useAchievementDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TAchievementForm>({
    resolver: zodResolver(achievementFormSchema),
    defaultValues: {},
  });
  const { data: dataAchievementById, isPending: isLoadingAchievementById } = useAchievementById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateAchievement, isPending: isLoadingCreateAchievement } =
    useCreateAchievement({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['useAchievementList'] });
        toast.success('Achievement created successfully');
        router.push('/admin/achievements');
      },
      onError: (error) => toast.error(error as string),
    });
  const { mutate: mutateUpdateAchievement, isPending: isLoadingUpdateAchievement } =
    useUpdateAchievement({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['useAchievementList'] });
        queryClient.invalidateQueries({ queryKey: ['useAchievementById', id] });
        toast.success('Achievement updated successfully');
        router.push('/admin/achievements');
      },
      onError: (error) => toast.error(error as string),
    });
  const onSubmit = (data: TAchievementForm) => {
    if (isEdit) mutateUpdateAchievement({ id, payload: data });
    else mutateCreateAchievement(data);
  };
  return {
    id,
    isEdit,
    form,
    dataAchievementById,
    isLoadingAchievementById,
    isLoadingCreateAchievement,
    isLoadingUpdateAchievement,
    onSubmit,
    router,
  };
};

const AchievementDetailContext = createContext<ReturnType<typeof useAchievementDetail> | undefined>(
  undefined,
);
export const AchievementDetailProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useAchievementDetail();
  return (
    <AchievementDetailContext.Provider value={value}>{children}</AchievementDetailContext.Provider>
  );
};
export const useAchievementDetailContext = () => {
  const context = useContext(AchievementDetailContext);
  if (!context)
    throw new Error('AchievementDetailContext must be used within AchievementDetailProvider');
  return context;
};
export default useAchievementDetailContext;
