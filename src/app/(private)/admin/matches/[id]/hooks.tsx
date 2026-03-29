'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useMatchById from '@/services/matches/useMatchById';
import useCreateMatch from '@/services/matches/useCreateMatch';
import useUpdateMatch from '@/services/matches/useUpdateMatch';
import { matchFormSchema, TMatchForm } from './validator';

const useMatchDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TMatchForm>({ resolver: zodResolver(matchFormSchema), defaultValues: {} });
  const { data: dataMatchById, isPending: isLoadingMatchById } = useMatchById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateMatch, isPending: isLoadingCreateMatch } = useCreateMatch({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      toast.success('Match berhasil dibuat');
      router.push('/admin/matches');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateMatch, isPending: isLoadingUpdateMatch } = useUpdateMatch({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      queryClient.invalidateQueries({ queryKey: ['useMatchById', id] });
      toast.success('Match berhasil diperbarui');
      router.push('/admin/matches');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TMatchForm) => {
    if (isEdit) mutateUpdateMatch({ id, payload: data });
    else mutateCreateMatch(data);
  };
  return {
    id,
    isEdit,
    form,
    dataMatchById,
    isLoadingMatchById,
    isLoadingCreateMatch,
    isLoadingUpdateMatch,
    onSubmit,
    router,
  };
};

const MatchDetailContext = createContext<ReturnType<typeof useMatchDetail> | undefined>(undefined);
export const MatchDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMatchDetail();
  return <MatchDetailContext.Provider value={value}>{children}</MatchDetailContext.Provider>;
};
export const useMatchDetailContext = () => {
  const context = useContext(MatchDetailContext);
  if (!context) throw new Error('MatchDetailContext must be used within MatchDetailProvider');
  return context;
};
export default useMatchDetailContext;
