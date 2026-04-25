'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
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
import { TLandingAdvantageItemCms } from '@/services/landing-cms/types';

import {
  advantageFormSchema,
  advantageItemFormSchema,
  TAdvantageForm,
  TAdvantageItemForm,
} from '../../validator';

const empty = { id: '', en: '', zh: '' };
const emptyItem = { title: empty, description: empty };

type ItemEditorState =
  | { mode: 'closed' }
  | { mode: 'create' }
  | { mode: 'edit'; item: TLandingAdvantageItemCms };

const useAdvantageFormState = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const isCreate = id === 'create';

  const [itemEditor, setItemEditor] = useState<ItemEditorState>({ mode: 'closed' });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TAdvantageForm>({
    resolver: zodResolver(advantageFormSchema),
    defaultValues: {
      title: empty,
      items: [emptyItem, emptyItem, emptyItem],
    },
  });

  const { fields: itemFields } = useFieldArray({ control, name: 'items' });

  const {
    control: itemControl,
    handleSubmit: itemHandleSubmit,
    reset: itemReset,
    formState: { errors: itemErrors },
  } = useForm<TAdvantageItemForm>({
    resolver: zodResolver(advantageItemFormSchema),
    defaultValues: { title: empty, description: empty },
  });

  const { data: dataAdvantage, isPending: isLoadingAdvantage } = useAdvantageById(
    !isCreate ? { params: { id } } : undefined,
  );

  useEffect(() => {
    if (!isCreate && dataAdvantage) {
      const items = Array.from({ length: 3 }, (_, i) => ({
        title: dataAdvantage.items?.[i]?.title ?? empty,
        description: dataAdvantage.items?.[i]?.description ?? empty,
      }));
      reset({ title: dataAdvantage.title ?? empty, items });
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

  const { mutate: mutateItemCreate, isPending: isLoadingItemCreate } = useAdvantageItemCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageById', id] });
      toast.success('Item added successfully');
      setItemEditor({ mode: 'closed' });
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateItemUpdate, isPending: isLoadingItemUpdate } = useAdvantageItemUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageById', id] });
      toast.success('Item updated successfully');
      setItemEditor({ mode: 'closed' });
    },
    onError: (e) => toast.error(e?.message),
  });

  const { mutate: mutateItemDelete, isPending: isLoadingItemDelete } = useAdvantageItemDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useAdvantageById', id] });
      toast.success('Item deleted successfully');
    },
    onError: (e) => toast.error(e?.message),
  });

  const openCreateItem = () => {
    itemReset({ title: empty, description: empty });
    setItemEditor({ mode: 'create' });
  };

  const openEditItem = (item: TLandingAdvantageItemCms) => {
    itemReset({ title: item.title, description: item.description });
    setItemEditor({ mode: 'edit', item });
  };

  const closeItemEditor = () => setItemEditor({ mode: 'closed' });

  const submitItem = (payload: TAdvantageItemForm) => {
    if (itemEditor.mode === 'create') {
      mutateItemCreate({ advantageId: id, payload });
    } else if (itemEditor.mode === 'edit') {
      mutateItemUpdate({ advantageId: id, itemId: itemEditor.item.id, payload });
    }
  };

  const confirmDeleteItem = (item: TLandingAdvantageItemCms) => {
    modalWarningInfo.open({
      title: 'Delete Item',
      message: 'Are you sure you want to delete this item? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      onConfirm: () => mutateItemDelete({ advantageId: id, itemId: item.id }),
    });
  };

  const onSubmit = (payload: TAdvantageForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Advantage' : 'Update Advantage',
      message: isCreate
        ? 'Are you sure you want to create this advantage section?'
        : 'Are you sure you want to update this advantage section?',
      onConfirm: () => {
        if (isCreate) {
          mutateCreate(payload);
        } else {
          mutateUpdate({ id, payload });
        }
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
    onSubmit,
    isLoadingAdvantage,
    isSubmitting: isLoadingCreate || isLoadingUpdate,
    itemFields,
    items: dataAdvantage?.items ?? [],
    itemEditor,
    openCreateItem,
    openEditItem,
    closeItemEditor,
    itemControl,
    itemHandleSubmit,
    itemErrors,
    submitItem,
    isLoadingItem: isLoadingItemCreate || isLoadingItemUpdate || isLoadingItemDelete,
    confirmDeleteItem,
    modalWarningInfo,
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
