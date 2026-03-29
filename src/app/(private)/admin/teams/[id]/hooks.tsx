'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useTeamById from '@/services/teams/useTeamById';
import useCreateTeam from '@/services/teams/useCreateTeam';
import useUpdateTeam from '@/services/teams/useUpdateTeam';
import { teamFormSchema, TTeamForm } from './validator';

const useTeamDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';

  const form = useForm<TTeamForm>({
    resolver: zodResolver(teamFormSchema),
    defaultValues: { name: '', description: '', logo_url: '', is_active: true },
  });

  const { data: dataTeamById, isPending: isLoadingTeamById } = useTeamById({
    params: { id: isEdit ? id : null },
  });

  const { mutate: mutateCreateTeam, isPending: isLoadingCreateTeam } = useCreateTeam({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTeamList'] });
      toast.success('Team berhasil dibuat');
      router.push('/admin/teams');
    },
    onError: (error) => toast.error(error as string),
  });

  const { mutate: mutateUpdateTeam, isPending: isLoadingUpdateTeam } = useUpdateTeam({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTeamList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamById', id] });
      toast.success('Team berhasil diperbarui');
      router.push('/admin/teams');
    },
    onError: (error) => toast.error(error as string),
  });

  const onSubmit = (data: TTeamForm) => {
    if (isEdit) mutateUpdateTeam({ id, payload: data });
    else mutateCreateTeam(data);
  };

  return {
    id,
    isEdit,
    form,
    dataTeamById,
    isLoadingTeamById,
    isLoadingCreateTeam,
    isLoadingUpdateTeam,
    onSubmit,
    router,
  };
};

const TeamDetailContext = createContext<ReturnType<typeof useTeamDetail> | undefined>(undefined);
export const TeamDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTeamDetail();
  return <TeamDetailContext.Provider value={value}>{children}</TeamDetailContext.Provider>;
};
export const useTeamDetailContext = () => {
  const context = useContext(TeamDetailContext);
  if (!context) throw new Error('TeamDetailContext must be used within TeamDetailProvider');
  return context;
};
export default useTeamDetailContext;
