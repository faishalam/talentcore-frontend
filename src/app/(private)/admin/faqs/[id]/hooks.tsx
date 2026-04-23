'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useFaqById from '@/services/faq/useFaqById';
import useFaqCreate from '@/services/faq/useFaqCreate';
import useFaqUpdate from '@/services/faq/useFaqUpdate';
import { faqFormSchema, TFaqForm } from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useFaqDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams() as { id: string };
  const { faqFormMode: mode } = useGlobalContext();
  const isUpdate = mode === 'update';
  const isView = mode === 'view';
  const modalWarningInfo = useModalWarningInfo();

  const {
    handleSubmit: handleSubmitFaqForm,
    setValue: setValueFaqForm,
    watch: watchFaqForm,
    control: controlFaqForm,
    reset: resetFaqForm,
    formState: { errors: errorsFaqForm },
  } = useForm<TFaqForm>({
    resolver: zodResolver(faqFormSchema),
    defaultValues: {
      question: '',
      answer: '',
      is_show: true,
    },
  });

  const PERSIST_KEY = 'create-faq-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchFaqForm,
    setValue: setValueFaqForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const { data: dataFaqById, isPending: isLoadingFaqById } = useFaqById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  const { mutate: mutateCreateFaq, isPending: isLoadingCreateFaq } = useFaqCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqList'] });
      queryClient.invalidateQueries({ queryKey: ['useFaqStatistics'] });
      toast.success('FAQ created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/faqs');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUpdateFaq, isPending: isLoadingUpdateFaq } = useFaqUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqList'] });
      queryClient.invalidateQueries({ queryKey: ['useFaqById', id] });
      queryClient.invalidateQueries({ queryKey: ['useFaqStatistics'] });
      toast.success('FAQ updated successfully');
      router.push('/admin/faqs');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const onSubmitFaqForm = (data: TFaqForm) => {
    modalWarningInfo.open({
      title: mode === 'create' ? 'Create FAQ' : 'Update FAQ',
      message:
        mode === 'create'
          ? 'Are you sure you want to create FAQ ini?'
          : 'Are you sure you want to update FAQ ini?',
      onConfirm: () => {
        if (mode === 'create') {
          mutateCreateFaq(data);
        } else if (mode === 'update' && id) {
          mutateUpdateFaq({ id, payload: data });
        }
      },
    });
  };

  useEffect(() => {
    if (dataFaqById && (mode === 'view' || mode === 'update')) {
      resetFaqForm(dataFaqById as unknown as TFaqForm);
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataFaqById, mode]);

  return {
    id,
    isUpdate,
    isView,
    dataFaqById,
    isLoadingFaqById,
    isLoadingCreateFaq,
    isLoadingUpdateFaq,
    onSubmitFaqForm,
    router,
    mode,
    modalWarningInfo,
    handleSubmitFaqForm,
    setValueFaqForm,
    controlFaqForm,
    errorsFaqForm,
    watchFaqForm,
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
