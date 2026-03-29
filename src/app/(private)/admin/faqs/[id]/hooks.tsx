'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useFaqById from '@/services/faqs/useFaqById';
import useCreateFaq from '@/services/faqs/useCreateFaq';
import useUpdateFaq from '@/services/faqs/useUpdateFaq';
import { faqFormSchema, TFaqForm } from './validator';

const useFaqDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TFaqForm>({ resolver: zodResolver(faqFormSchema), defaultValues: {} });
  const { data: dataFaqById, isPending: isLoadingFaqById } = useFaqById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateFaq, isPending: isLoadingCreateFaq } = useCreateFaq({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqList'] });
      toast.success('FAQ berhasil dibuat');
      router.push('/admin/faqs');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateFaq, isPending: isLoadingUpdateFaq } = useUpdateFaq({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqList'] });
      queryClient.invalidateQueries({ queryKey: ['useFaqById', id] });
      toast.success('FAQ berhasil diperbarui');
      router.push('/admin/faqs');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TFaqForm) => {
    if (isEdit) mutateUpdateFaq({ id, payload: data });
    else mutateCreateFaq(data);
  };
  return {
    id,
    isEdit,
    form,
    dataFaqById,
    isLoadingFaqById,
    isLoadingCreateFaq,
    isLoadingUpdateFaq,
    onSubmit,
    router,
  };
};

const FaqDetailContext = createContext<ReturnType<typeof useFaqDetail> | undefined>(undefined);
export const FaqDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useFaqDetail();
  return <FaqDetailContext.Provider value={value}>{children}</FaqDetailContext.Provider>;
};
export const useFaqDetailContext = () => {
  const context = useContext(FaqDetailContext);
  if (!context) throw new Error('FaqDetailContext must be used within FaqDetailProvider');
  return context;
};
export default useFaqDetailContext;
