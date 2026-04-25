'use client';

import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useGalleryById from '@/services/gallery/useGalleryById';
import useGalleryCreate from '@/services/gallery/useGalleryCreate';
import useGalleryUpdate from '@/services/gallery/useGalleryUpdate';
import { galleryVideoFormSchema, TGalleryVideoForm } from '@/app/(private)/admin/gallery/validator';

const empty = { id: '', en: '', zh: '' };

const useGalleryVideoForm = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const isCreate = id === 'create';

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<TGalleryVideoForm>({
    resolver: zodResolver(galleryVideoFormSchema),
    defaultValues: {
      type: 'video',
      title: empty,
      description: empty,
      content_url: '',
    },
  });

  const { data: dataGallery, isPending: isLoadingGallery } = useGalleryById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataGallery) {
      reset({
        type: 'video',
        title: (dataGallery.title as TGalleryVideoForm['title']) ?? empty,
        description: (dataGallery.description as TGalleryVideoForm['description']) ?? empty,
        content_url: dataGallery.content_url ?? '',
      });
    }
  }, [dataGallery, isCreate, reset]);

  const { mutate: mutateCreate, isPending: isLoadingCreate } = useGalleryCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryList'] });
      queryClient.invalidateQueries({ queryKey: ['useGalleryStatistics'] });
      toast.success('Video created successfully');
      router.push('/admin/gallery');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUpdate, isPending: isLoadingUpdate } = useGalleryUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryList'] });
      queryClient.invalidateQueries({ queryKey: ['useGalleryStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGalleryById', id] });
      toast.success('Video updated successfully');
      router.push('/admin/gallery');
    },
    onError: (e) => toast.error(e?.message),
  });

  const onSubmit = (payload: TGalleryVideoForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Video' : 'Update Video',
      message: isCreate
        ? 'Are you sure you want to create this gallery video?'
        : 'Are you sure you want to update this gallery video?',
      onConfirm: () => {
        if (isCreate) mutateCreate(payload);
        else mutateUpdate({ id, payload });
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
    watch,
    onSubmit,
    isLoadingGallery,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
  };
};

const Ctx = createContext<ReturnType<typeof useGalleryVideoForm> | undefined>(undefined);

export const GalleryVideoFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGalleryVideoForm();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useGalleryVideoFormContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('GalleryVideoFormContext must be used within GalleryVideoFormProvider');
  return ctx;
};

export default useGalleryVideoFormContext;
