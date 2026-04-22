'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useOfficeById from '@/services/offices/useOfficeById';
import useOfficeCreate from '@/services/offices/useOfficeCreate';
import useOfficeUpdate from '@/services/offices/useOfficeUpdate';
import { officeFormSchema, TOfficeForm, TOfficeFormInput } from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useOfficeDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams() as { id: string };
  const { officeFormMode: mode } = useGlobalContext();
  const isCreate = mode === 'create';
  const isUpdate = mode === 'update';
  const isView = mode === 'view';
  const modalWarningInfo = useModalWarningInfo();

  const {
    handleSubmit: handleSubmitOfficeForm,
    setValue: setValueOfficeForm,
    watch: watchOfficeForm,
    control: controlOfficeForm,
    reset: resetOfficeForm,
    formState: { errors: errorsOfficeForm },
  } = useForm<TOfficeFormInput, unknown, TOfficeForm>({
    resolver: zodResolver(officeFormSchema),
    defaultValues: {
      name: '',
      city: '',
      address: '',
      phone: '',
      email: '',
      description: '',
      lat: '',
      lng: '',
      order: 0,
      is_head_office: false,
      is_future_plan: false,
      is_active: true,
    },
  });

  const PERSIST_KEY = 'create-office-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchOfficeForm,
    setValue: setValueOfficeForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const { data: dataOfficeById, isPending: isLoadingOfficeById } = useOfficeById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  const { mutate: mutateCreateOffice, isPending: isLoadingCreateOffice } = useOfficeCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useOfficeList'] });
      queryClient.invalidateQueries({ queryKey: ['useOfficeStatistics'] });
      toast.success('Office created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/offices');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUpdateOffice, isPending: isLoadingUpdateOffice } = useOfficeUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useOfficeList'] });
      queryClient.invalidateQueries({ queryKey: ['useOfficeStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useOfficeById', id] });
      toast.success('Office updated successfully');
      router.push('/admin/offices');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const onSubmitOfficeForm = (data: TOfficeForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Office' : 'Update Office',
      message: isCreate
        ? 'Are you sure you want to create office ini?'
        : 'Are you sure you want to update office ini?',
      onConfirm: () => {
        const payload: TOfficeForm = {
          ...data,
          address: data.address || undefined,
          phone: data.phone || undefined,
          email: data.email || undefined,
        };
        if (isCreate) {
          mutateCreateOffice(payload);
        } else if (isUpdate && id) {
          mutateUpdateOffice({ id, payload });
        }
      },
    });
  };

  useEffect(() => {
    if (dataOfficeById && (isUpdate || isView)) {
      resetOfficeForm({
        name: dataOfficeById.name ?? '',
        city: dataOfficeById.city ?? '',
        address: dataOfficeById.address ?? '',
        phone: dataOfficeById.phone ?? '',
        email: dataOfficeById.email ?? '',
        description: dataOfficeById.description ?? '',
        lat: dataOfficeById.lat ?? '',
        lng: dataOfficeById.lng ?? '',
        order: dataOfficeById.order ?? 0,
        is_head_office: !!dataOfficeById.is_head_office,
        is_future_plan: !!dataOfficeById.is_future_plan,
        is_active: !!dataOfficeById.is_active,
      });
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
  }, [dataOfficeById, isUpdate, isView, resetOfficeForm]);

  return {
    id,
    isCreate,
    isUpdate,
    isView,
    dataOfficeById,
    isLoadingOfficeById,
    isLoadingCreateOffice,
    isLoadingUpdateOffice,
    onSubmitOfficeForm,
    router,
    mode,
    modalWarningInfo,
    handleSubmitOfficeForm,
    setValueOfficeForm,
    controlOfficeForm,
    errorsOfficeForm,
    watchOfficeForm,
  };
};

const OfficeDetailContext = createContext<ReturnType<typeof useOfficeDetail> | undefined>(
  undefined,
);
export const OfficeDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useOfficeDetail();
  return <OfficeDetailContext.Provider value={value}>{children}</OfficeDetailContext.Provider>;
};
export const useOfficeDetailContext = () => {
  const context = useContext(OfficeDetailContext);
  if (!context) throw new Error('OfficeDetailContext must be used within OfficeDetailProvider');
  return context;
};
export default useOfficeDetailContext;
