'use client';

import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useFoundationById from '@/services/landing-cms/useFoundationById';
import useFoundationCreate from '@/services/landing-cms/useFoundationCreate';
import useFoundationUpdate from '@/services/landing-cms/useFoundationUpdate';
import useFoundationUpload from '@/services/landing-cms/useFoundationUpload';

import { foundationFormSchema, TFoundationForm } from '../../validator';

const empty = { id: '', en: '', zh: '' };

const useFoundationFormState = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const isCreate = id === 'create';

  /* Parent foundation form */
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TFoundationForm>({
    resolver: zodResolver(foundationFormSchema),
    defaultValues: {
      photo_url: '',
      preview_url: '',
      description: empty,
      vision: empty,
      mission: empty,
      core_values: [],
    },
  });

  const {
    fields: coreValuesFields,
    append: appendCoreValue,
    remove: removeCoreValue,
  } = useFieldArray({ control, name: 'core_values' });

  const { data: dataFoundation, isPending: isLoadingFoundation } = useFoundationById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataFoundation) {
      reset({
        photo_url: dataFoundation.photo_url ?? '',
        preview_url: dataFoundation.photo_url ?? '',
        description: dataFoundation.description ?? empty,
        vision: dataFoundation.vision ?? empty,
        mission: dataFoundation.mission ?? empty,
        core_values:
          dataFoundation.core_values?.map((cv) => ({
            title: cv.title ?? empty,
            description: cv.description ?? empty,
          })) ?? [],
      });
    }
  }, [dataFoundation, isCreate, reset]);

  const { mutate: mutateCreate, isPending: isLoadingCreate } = useFoundationCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFoundationList'] });
      toast.success('Foundation created successfully');
      router.push('/admin/landing-foundations');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUpdate, isPending: isLoadingUpdate } = useFoundationUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFoundationList'] });
      queryClient.invalidateQueries({ queryKey: ['useFoundationById', id] });
      toast.success('Foundation updated successfully');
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

  const onSubmit = (payload: TFoundationForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Foundation' : 'Update Foundation',
      message: isCreate
        ? 'Are you sure you want to create this foundation?'
        : 'Are you sure you want to update this foundation?',
      onConfirm: () => {
        if (isCreate) {
          mutateCreate(payload);
        } else {
          const { preview_url: _previewUrl, ...rest } = payload;
          void _previewUrl;
          mutateUpdate({ id, payload: rest });
        }
      },
    });
  };

  return {
    id,
    isCreate,
    router,
    // foundation form
    control,
    handleSubmit,
    errors,
    setValue,
    watch,
    onSubmit,
    isLoadingFoundation,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
    // photo upload
    mutateUploadPhoto,
    isLoadingUploadPhoto,
    // inline core values
    coreValuesFields,
    appendCoreValue,
    removeCoreValue,
  };
};

const Ctx = createContext<ReturnType<typeof useFoundationFormState> | undefined>(undefined);

export const FoundationFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useFoundationFormState();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useFoundationFormContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('FoundationFormContext must be used within FoundationFormProvider');
  return ctx;
};

export default useFoundationFormContext;
