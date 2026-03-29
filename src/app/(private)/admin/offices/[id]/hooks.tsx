'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useOfficeById from '@/services/offices/useOfficeById';
import useCreateOffice from '@/services/offices/useCreateOffice';
import useUpdateOffice from '@/services/offices/useUpdateOffice';
import { officeFormSchema, TOfficeForm } from './validator';

const useOfficeDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TOfficeForm>({ resolver: zodResolver(officeFormSchema), defaultValues: {} });
  const { data: dataOfficeById, isPending: isLoadingOfficeById } = useOfficeById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateOffice, isPending: isLoadingCreateOffice } = useCreateOffice({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useOfficeList'] });
      toast.success('Office berhasil dibuat');
      router.push('/admin/offices');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateOffice, isPending: isLoadingUpdateOffice } = useUpdateOffice({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useOfficeList'] });
      queryClient.invalidateQueries({ queryKey: ['useOfficeById', id] });
      toast.success('Office berhasil diperbarui');
      router.push('/admin/offices');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TOfficeForm) => {
    if (isEdit) mutateUpdateOffice({ id, payload: data });
    else mutateCreateOffice(data);
  };
  return {
    id,
    isEdit,
    form,
    dataOfficeById,
    isLoadingOfficeById,
    isLoadingCreateOffice,
    isLoadingUpdateOffice,
    onSubmit,
    router,
  };
};

const OfficeDetailContext = createContext<ReturnType<typeof useOfficeDetail> | undefined>(
  undefined,
);
export const OfficeDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useOfficeDetail();
  return <OfficeDetailContext.Provider value={value}>{children}</OfficeDetailContext.Provider>;
};
export const useOfficeDetailContext = () => {
  const context = useContext(OfficeDetailContext);
  if (!context) throw new Error('OfficeDetailContext must be used within OfficeDetailProvider');
  return context;
};
export default useOfficeDetailContext;
