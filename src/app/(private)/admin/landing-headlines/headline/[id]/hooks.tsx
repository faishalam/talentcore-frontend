'use client';

import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useHeadlineById from '@/services/landing-cms/useHeadlineById';
import useHeadlineCreate from '@/services/landing-cms/useHeadlineCreate';
import useHeadlineUpdate from '@/services/landing-cms/useHeadlineUpdate';
import useFoundationUpload from '@/services/landing-cms/useFoundationUpload';
import { headlineFormSchema, THeadlineForm } from '../../validator';

const empty = { id: '', en: '', zh: '' };

const useHeadlineForm = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const isCreate = id === 'create';
  const mode: 'create' | 'update' = isCreate ? 'create' : 'update';

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<THeadlineForm>({
    resolver: zodResolver(headlineFormSchema),
    defaultValues: {
      photo_url: '',
      preview_url: '',
      photo_description: empty,
      title: empty,
      description: empty,
    },
  });

  const { data: dataHeadline, isPending: isLoadingHeadline } = useHeadlineById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataHeadline) {
      reset({
        photo_url: dataHeadline.photo_url ?? '',
        preview_url: dataHeadline.photo_url ?? '',
        photo_description: dataHeadline.photo_description ?? empty,
        title: dataHeadline.title ?? empty,
        description: dataHeadline.description ?? empty,
      });
    }
  }, [dataHeadline, isCreate, reset]);

  const { mutate: mutateCreate, isPending: isLoadingCreate } = useHeadlineCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useHeadlineList'] });
      toast.success('Headline created successfully');
      router.push('/admin/landing-headlines');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUpdate, isPending: isLoadingUpdate } = useHeadlineUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useHeadlineList'] });
      queryClient.invalidateQueries({ queryKey: ['useHeadlineById', id] });
      toast.success('Headline updated successfully');
      router.push('/admin/landing-headlines');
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

  const onSubmit = (payload: THeadlineForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Headline' : 'Update Headline',
      message: isCreate
        ? 'Are you sure you want to create this headline?'
        : 'Are you sure you want to update this headline?',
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
    mode,
    isCreate,
    router,
    control,
    handleSubmit,
    errors,
    setValue,
    watch,
    onSubmit,
    isLoadingHeadline,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
    mutateUploadPhoto,
    isLoadingUploadPhoto,
  };
};

const Ctx = createContext<ReturnType<typeof useHeadlineForm> | undefined>(undefined);

export const HeadlineFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useHeadlineForm();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useHeadlineFormContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('HeadlineFormContext must be used within HeadlineFormProvider');
  return ctx;
};

export default useHeadlineFormContext;
