'use client';

import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useTalentById from '@/services/talents/useTalentById';
import useCreateTalent from '@/services/talents/useCreateTalent';
import useUpdateTalent from '@/services/talents/useUpdateTalent';
import { talentFormSchema, TTalentForm } from './validator';

const useTalentDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';

  const form = useForm<TTalentForm>({
    resolver: zodResolver(talentFormSchema),
    defaultValues: {
      ign: '',
      rank: '',
      bio: '',
      is_active: true,
    },
  });

  const { data: dataTalentById, isPending: isLoadingTalentById } = useTalentById({
    params: { id: isEdit ? id : null },
  });

  const { mutate: mutateCreateTalent, isPending: isLoadingCreateTalent } = useCreateTalent({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      toast.success('Talent berhasil dibuat');
      router.push('/admin/talents');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const { mutate: mutateUpdateTalent, isPending: isLoadingUpdateTalent } = useUpdateTalent({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentById', id] });
      toast.success('Talent berhasil diperbarui');
      router.push('/admin/talents');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const onSubmit = (data: TTalentForm) => {
    if (isEdit) {
      mutateUpdateTalent({ id, payload: data });
    } else {
      mutateCreateTalent(data);
    }
  };

  return {
    id,
    isEdit,
    form,
    dataTalentById,
    isLoadingTalentById,
    isLoadingCreateTalent,
    isLoadingUpdateTalent,
    onSubmit,
    router,
  };
};

const TalentDetailContext = createContext<ReturnType<typeof useTalentDetail> | undefined>(
  undefined,
);

export const TalentDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTalentDetail();
  return <TalentDetailContext.Provider value={value}>{children}</TalentDetailContext.Provider>;
};

export const useTalentDetailContext = () => {
  const context = useContext(TalentDetailContext);
  if (context === undefined) {
    throw new Error('TalentDetailContext must be used within TalentDetailProvider');
  }
  return context;
};

export default useTalentDetailContext;
