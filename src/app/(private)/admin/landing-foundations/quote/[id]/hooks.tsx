'use client';

import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useQuoteFounderById from '@/services/landing-cms/useQuoteFounderById';
import useQuoteFounderCreate from '@/services/landing-cms/useQuoteFounderCreate';
import useQuoteFounderUpdate from '@/services/landing-cms/useQuoteFounderUpdate';
import useFoundationUpload from '@/services/landing-cms/useFoundationUpload';
import { quoteFounderFormSchema, TQuoteFounderForm } from '../../validator';

const empty = { id: '', en: '', zh: '' };

const useQuoteForm = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const isCreate = id === 'create';

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TQuoteFounderForm>({
    resolver: zodResolver(quoteFounderFormSchema),
    defaultValues: { photo_url: '', preview_url: '', founder_name: empty, quote: empty },
  });

  const { data: dataQuote, isPending: isLoadingQuote } = useQuoteFounderById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataQuote) {
      reset({
        photo_url: dataQuote.photo_url ?? '',
        preview_url: dataQuote.photo_url ?? '',
        founder_name: dataQuote.founder_name ?? empty,
        quote: dataQuote.quote ?? empty,
      });
    }
  }, [dataQuote, isCreate, reset]);

  const { mutate: mutateCreate, isPending: isLoadingCreate } = useQuoteFounderCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useQuoteFounderList'] });
      toast.success('Quote created successfully');
      router.push('/admin/landing-foundations');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUpdate, isPending: isLoadingUpdate } = useQuoteFounderUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useQuoteFounderList'] });
      queryClient.invalidateQueries({ queryKey: ['useQuoteFounderById', id] });
      toast.success('Quote updated successfully');
      router.push('/admin/landing-foundations');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUploadPhoto, isPending: isLoadingUploadPhoto } = useFoundationUpload({
    onSuccess: (data) => {
      setValue('preview_url', data.preview_url, { shouldDirty: true, shouldValidate: true });
      setValue('photo_url', data.presign_url, { shouldDirty: true, shouldValidate: true });
      toast.success('Photo uploaded successfully');
    },
    onError: () => {
      toast.error('Failed to upload photo');
    },
  });

  const onSubmit = (payload: TQuoteFounderForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Quote' : 'Update Quote',
      message: isCreate
        ? 'Are you sure you want to create this founder quote?'
        : 'Are you sure you want to update this founder quote?',
      onConfirm: () => {
        const { preview_url: _previewUrl, ...rest } = payload;
        void _previewUrl;
        if (isCreate) mutateCreate(rest);
        else mutateUpdate({ id, payload: rest });
      },
    });
  };

  return {
    id,
    isCreate,
    router,
    control,
    handleSubmit,
    errors,
    setValue,
    watch,
    onSubmit,
    isLoadingQuote,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
    mutateUploadPhoto,
    isLoadingUploadPhoto,
  };
};

const Ctx = createContext<ReturnType<typeof useQuoteForm> | undefined>(undefined);

export const QuoteFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useQuoteForm();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useQuoteFormContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('QuoteFormContext must be used within QuoteFormProvider');
  return ctx;
};

export default useQuoteFormContext;
