'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useAdvantageById from '@/services/landing-cms/useAdvantageById';
import useAdvantageCreate from '@/services/landing-cms/useAdvantageCreate';
import useAdvantageUpdate from '@/services/landing-cms/useAdvantageUpdate';

import useAdvantageItemCreate from '@/services/landing-cms/useAdvantageItemCreate';
import useAdvantageItemUpdate from '@/services/landing-cms/useAdvantageItemUpdate';
import useAdvantageItemDelete from '@/services/landing-cms/useAdvantageItemDelete';

import {
  advantageFormSchema,
  TAdvantageForm,
  advantageItemFormSchema,
  TAdvantageItemForm,
} from '../../validator';
import { TLandingAdvantageItemCms } from '@/services/landing-cms/types';

const empty = { id: '', en: '', zh: '' };

type ItemEditState =
  | { mode: 'closed' }
  | { mode: 'create' }
  | { mode: 'update'; data: TLandingAdvantageItemCms };

const useAdvantageFormState = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const isCreate = id === 'create';

  /* Parent advantage form */
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TAdvantageForm>({
    resolver: zodResolver(advantageFormSchema),
    defaultValues: { label: empty, title: empty, description: empty, items: [] },
  });

  const { data: dataAdvantage, isPending: isLoadingAdvantage } = useAdvantageById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataAdvantage) {
      reset({
        label: dataAdvantage.label ?? empty,
        title: dataAdvantage.title ?? empty,
        description: dataAdvantage.description ?? empty,
        items: [],
      });
    }
  }, [dataAdvantage, isCreate, reset]);

  const { mutate: mutateCreate, isPending: isLoadingCreate } = useAdvantageCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageList'] });
      toast.success('Advantage section created successfully');
      router.push('/admin/landing-headlines');
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateUpdate, isPending: isLoadingUpdate } = useAdvantageUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageList'] });
      queryClient.invalidateQueries({ queryKey: ['useAdvantageById', id] });
      toast.success('Advantage section updated successfully');
      router.push('/admin/landing-headlines');
    },
    onError: (e) => toast.error(e?.message),
  });

  const onSubmit = (payload: TAdvantageForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Advantage' : 'Update Advantage',
      message: isCreate
        ? 'Are you sure you want to create this advantage section?'
        : 'Are you sure you want to update this advantage section?',
      onConfirm: () => {
        if (isCreate) {
          const { items: _ignore, ...rest } = payload;
          void _ignore;
          mutateCreate(rest as TAdvantageForm);
        } else {
          const { items: _ignore, ...rest } = payload;
          void _ignore;
          mutateUpdate({ id, payload: rest });
        }
      },
    });
  };

  /* Items inline editor */
  const [itemEditor, setItemEditor] = useState<ItemEditState>({ mode: 'closed' });

  const {
    control: itemControl,
    handleSubmit: itemHandleSubmit,
    reset: itemReset,
    formState: { errors: itemErrors },
  } = useForm<TAdvantageItemForm>({
    resolver: zodResolver(advantageItemFormSchema),
    defaultValues: { icon: '', title: empty, description: empty },
  });

  const openCreateItem = () => {
    itemReset({ icon: '', title: empty, description: empty });
    setItemEditor({ mode: 'create' });
  };

  const openEditItem = (it: TLandingAdvantageItemCms) => {
    itemReset({
      icon: it.icon ?? '',
      title: it.title ?? empty,
      description: it.description ?? empty,
    });
    setItemEditor({ mode: 'update', data: it });
  };

  const closeItemEditor = () => setItemEditor({ mode: 'closed' });

  const { mutate: mutateItemCreate, isPending: isLoadingItemCreate } = useAdvantageItemCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageById', id] });
      toast.success('Item added');
      closeItemEditor();
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateItemUpdate, isPending: isLoadingItemUpdate } = useAdvantageItemUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageById', id] });
      toast.success('Item updated');
      closeItemEditor();
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateItemDelete } = useAdvantageItemDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageById', id] });
      toast.success('Item deleted');
    },
    onError: (e) => toast.error(e?.message),
  });

  const submitItem = (payload: TAdvantageItemForm) => {
    if (itemEditor.mode === 'create') {
      mutateItemCreate({ advantageId: id, payload });
    } else if (itemEditor.mode === 'update') {
      mutateItemUpdate({ advantageId: id, itemId: itemEditor.data.id, payload });
    }
  };

  const confirmDeleteItem = (it: TLandingAdvantageItemCms) => {
    modalWarningInfo.open({
      title: 'Delete Item',
      message: 'Are you sure to delete this item?',
      confirmText: 'Delete',
      onConfirm: () => mutateItemDelete({ advantageId: id, itemId: it.id }),
    });
  };

  return {
    id,
    isCreate,
    router,
    // advantage form
    control,
    handleSubmit,
    errors,
    onSubmit,
    isLoadingAdvantage,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
    // items
    items: dataAdvantage?.items ?? [],
    itemEditor,
    openCreateItem,
    openEditItem,
    closeItemEditor,
    itemControl,
    itemHandleSubmit,
    itemErrors,
    submitItem,
    isLoadingItem: isLoadingItemCreate || isLoadingItemUpdate,
    confirmDeleteItem,
  };
};

const Ctx = createContext<ReturnType<typeof useAdvantageFormState> | undefined>(undefined);

export const AdvantageFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useAdvantageFormState();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useAdvantageFormContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('AdvantageFormContext must be used within AdvantageFormProvider');
  return ctx;
};

export default useAdvantageFormContext;
