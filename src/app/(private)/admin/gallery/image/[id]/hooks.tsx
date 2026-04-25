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
import useGalleryUpload from '@/services/gallery/useGalleryUpload';
import { galleryImageFormSchema, TGalleryImageForm } from '@/app/(private)/admin/gallery/validator';

const empty = { id: '', en: '', zh: '' };

const useGalleryImageForm = () => {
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
  } = useForm<TGalleryImageForm>({
    resolver: zodResolver(galleryImageFormSchema),
    defaultValues: {
      type: 'image',
      title: empty,
      description: empty,
      content_url: '',
      preview_url: '',
    },
  });

  const { data: dataGallery, isPending: isLoadingGallery } = useGalleryById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataGallery) {
      reset({
        type: 'image',
        title: (dataGallery.title as TGalleryImageForm['title']) ?? empty,
        description: (dataGallery.description as TGalleryImageForm['description']) ?? empty,
        content_url: dataGallery.content_url ?? '',
        preview_url: dataGallery.content_url ?? '',
      });
    }
  }, [dataGallery, isCreate, reset]);

  const { mutate: mutateCreate, isPending: isLoadingCreate } = useGalleryCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryList'] });
      queryClient.invalidateQueries({ queryKey: ['useGalleryStatistics'] });
      toast.success('Image created successfully');
      router.push('/admin/gallery');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUpdate, isPending: isLoadingUpdate } = useGalleryUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryList'] });
      queryClient.invalidateQueries({ queryKey: ['useGalleryStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGalleryById', id] });
      toast.success('Image updated successfully');
      router.push('/admin/gallery');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUploadPhoto, isPending: isLoadingUploadPhoto } = useGalleryUpload({
    onSuccess: (data) => {
      setValue('preview_url', data.preview_url, { shouldDirty: true, shouldValidate: true });
      setValue('content_url', data.preview_url, { shouldDirty: true, shouldValidate: true });
      toast.success('Photo uploaded successfully');
    },
    onError: () => {
      toast.error('Failed to upload photo');
    },
  });

  const onSubmit = (payload: TGalleryImageForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Image' : 'Update Image',
      message: isCreate
        ? 'Are you sure you want to create this gallery image?'
        : 'Are you sure you want to update this gallery image?',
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
    isLoadingGallery,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
    mutateUploadPhoto,
    isLoadingUploadPhoto,
  };
};

const Ctx = createContext<ReturnType<typeof useGalleryImageForm> | undefined>(undefined);

export const GalleryImageFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGalleryImageForm();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useGalleryImageFormContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('GalleryImageFormContext must be used within GalleryImageFormProvider');
  return ctx;
};

export default useGalleryImageFormContext;
