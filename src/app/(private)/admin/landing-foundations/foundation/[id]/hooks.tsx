'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useFoundationById from '@/services/landing-cms/useFoundationById';
import useFoundationCreate from '@/services/landing-cms/useFoundationCreate';
import useFoundationUpdate from '@/services/landing-cms/useFoundationUpdate';

import useCoreValueCreate from '@/services/landing-cms/useCoreValueCreate';
import useCoreValueUpdate from '@/services/landing-cms/useCoreValueUpdate';
import useCoreValueDelete from '@/services/landing-cms/useCoreValueDelete';

import {
  foundationFormSchema,
  TFoundationForm,
  TCoreValueForm,
  coreValueFormSchema,
} from '../../validator';
import { TLandingCoreValueCms } from '@/services/landing-cms/types';

const empty = { id: '', en: '', zh: '' };

type CoreValueEditState =
  | { mode: 'closed' }
  | { mode: 'create' }
  | { mode: 'update'; data: TLandingCoreValueCms };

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
    formState: { errors },
  } = useForm<TFoundationForm>({
    resolver: zodResolver(foundationFormSchema),
    defaultValues: {
      title: empty,
      title_highlight: empty,
      description: empty,
      vision: empty,
      mission: empty,
      core_values: [],
    },
  });

  const { data: dataFoundation, isPending: isLoadingFoundation } = useFoundationById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataFoundation) {
      reset({
        title: dataFoundation.title ?? empty,
        title_highlight: dataFoundation.title_highlight ?? empty,
        description: dataFoundation.description ?? empty,
        vision: dataFoundation.vision ?? empty,
        mission: dataFoundation.mission ?? empty,
        core_values: [],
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
          const { core_values: _ignore, ...rest } = payload;
          void _ignore;
          mutateUpdate({ id, payload: rest });
        }
      },
    });
  };

  /* Core values inline editor */
  const [coreValueEditor, setCoreValueEditor] = useState<CoreValueEditState>({ mode: 'closed' });

  const {
    control: cvControl,
    handleSubmit: cvHandleSubmit,
    reset: cvReset,
    formState: { errors: cvErrors },
  } = useForm<TCoreValueForm>({
    resolver: zodResolver(coreValueFormSchema),
    defaultValues: { title: empty, description: empty },
  });

  const openCreateCoreValue = () => {
    cvReset({ title: empty, description: empty });
    setCoreValueEditor({ mode: 'create' });
  };

  const openEditCoreValue = (cv: TLandingCoreValueCms) => {
    cvReset({ title: cv.title ?? empty, description: cv.description ?? empty });
    setCoreValueEditor({ mode: 'update', data: cv });
  };

  const closeCoreValueEditor = () => setCoreValueEditor({ mode: 'closed' });

  const { mutate: mutateCvCreate, isPending: isLoadingCvCreate } = useCoreValueCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFoundationById', id] });
      toast.success('Core value added');
      closeCoreValueEditor();
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateCvUpdate, isPending: isLoadingCvUpdate } = useCoreValueUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFoundationById', id] });
      toast.success('Core value updated');
      closeCoreValueEditor();
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateCvDelete } = useCoreValueDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFoundationById', id] });
      toast.success('Core value deleted');
    },
    onError: (e) => toast.error(e?.message),
  });

  const submitCoreValue = (payload: TCoreValueForm) => {
    if (coreValueEditor.mode === 'create') {
      mutateCvCreate({ foundationId: id, payload });
    } else if (coreValueEditor.mode === 'update') {
      mutateCvUpdate({ foundationId: id, valueId: coreValueEditor.data.id, payload });
    }
  };

  const confirmDeleteCoreValue = (cv: TLandingCoreValueCms) => {
    modalWarningInfo.open({
      title: 'Delete Core Value',
      message: 'Are you sure to delete this core value?',
      confirmText: 'Delete',
      onConfirm: () => mutateCvDelete({ foundationId: id, valueId: cv.id }),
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
    onSubmit,
    isLoadingFoundation,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
    // foundation data for core values display
    coreValues: dataFoundation?.core_values ?? [],
    // core value editor
    coreValueEditor,
    openCreateCoreValue,
    openEditCoreValue,
    closeCoreValueEditor,
    cvControl,
    cvHandleSubmit,
    cvErrors,
    submitCoreValue,
    isLoadingCv: isLoadingCvCreate || isLoadingCvUpdate,
    confirmDeleteCoreValue,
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
