'use client';

import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

import useAdvantageById from '@/services/landing-cms/useAdvantageById';
import useAdvantageCreate from '@/services/landing-cms/useAdvantageCreate';
import useAdvantageUpdate from '@/services/landing-cms/useAdvantageUpdate';

import { advantageFormSchema, TAdvantageForm } from '../../validator';

const empty = { id: '', en: '', zh: '' };
const emptyItem = { title: empty, description: empty };

const useAdvantageFormState = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const isCreate = id === 'create';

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
