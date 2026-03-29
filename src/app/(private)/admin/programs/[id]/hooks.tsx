'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useProgramById from '@/services/programs/useProgramById';
import useCreateProgram from '@/services/programs/useCreateProgram';
import useUpdateProgram from '@/services/programs/useUpdateProgram';
import { programFormSchema, TProgramForm } from './validator';

const useProgramDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TProgramForm>({
    resolver: zodResolver(programFormSchema),
    defaultValues: {},
  });
  const { data: dataProgramById, isPending: isLoadingProgramById } = useProgramById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateProgram, isPending: isLoadingCreateProgram } = useCreateProgram({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProgramList'] });
      toast.success('Program berhasil dibuat');
      router.push('/admin/programs');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateProgram, isPending: isLoadingUpdateProgram } = useUpdateProgram({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProgramList'] });
      queryClient.invalidateQueries({ queryKey: ['useProgramById', id] });
      toast.success('Program berhasil diperbarui');
      router.push('/admin/programs');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TProgramForm) => {
    if (isEdit) mutateUpdateProgram({ id, payload: data });
    else mutateCreateProgram(data);
  };
  return {
    id,
    isEdit,
    form,
    dataProgramById,
    isLoadingProgramById,
    isLoadingCreateProgram,
    isLoadingUpdateProgram,
    onSubmit,
    router,
  };
};

const ProgramDetailContext = createContext<ReturnType<typeof useProgramDetail> | undefined>(
  undefined,
);
export const ProgramDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useProgramDetail();
  return <ProgramDetailContext.Provider value={value}>{children}</ProgramDetailContext.Provider>;
};
export const useProgramDetailContext = () => {
  const context = useContext(ProgramDetailContext);
  if (!context) throw new Error('ProgramDetailContext must be used within ProgramDetailProvider');
  return context;
};
export default useProgramDetailContext;
