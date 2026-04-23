'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useSponsorById from '@/services/sponsor/useSponsorById';
import useSponsorCreate from '@/services/sponsor/useSponsorCreate';
import useSponsorUpdate from '@/services/sponsor/useSponsorUpdate';
import { sponsorFormSchema, TSponsorForm } from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useSponsorDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams() as { id: string };
  const { sponsorFormMode: mode } = useGlobalContext();
  const isUpdate = mode === 'update';
  const isView = mode === 'view';
  const modalWarningInfo = useModalWarningInfo();

  const {
    handleSubmit: handleSubmitSponsorForm,
    setValue: setValueSponsorForm,
    watch: watchSponsorForm,
    control: controlSponsorForm,
    reset: resetSponsorForm,
    formState: { errors: errorsSponsorForm },
  } = useForm<TSponsorForm>({
    resolver: zodResolver(sponsorFormSchema),
  });

  const PERSIST_KEY = 'create-sponsor-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchSponsorForm,
    setValue: setValueSponsorForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const { data: dataSponsorById, isPending: isLoadingSponsorById } = useSponsorById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  const { mutate: mutateCreateSponsor, isPending: isLoadingCreateSponsor } = useSponsorCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useSponsorList'] });
      queryClient.invalidateQueries({ queryKey: ['useSponsorStatistics'] });
      toast.success('Sponsor created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/sponsors');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUpdateSponsor, isPending: isLoadingUpdateSponsor } = useSponsorUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useSponsorList'] });
      queryClient.invalidateQueries({ queryKey: ['useSponsorById', id] });
      queryClient.invalidateQueries({ queryKey: ['useSponsorStatistics'] });
      toast.success('Sponsor updated successfully');
      router.push('/admin/sponsors');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const onSubmitSponsorForm = (data: TSponsorForm) => {
    modalWarningInfo.open({
      title: mode === 'create' ? 'Create Sponsor' : 'Update Sponsor',
      message:
        mode === 'create'
          ? 'Are you sure you want to create sponsor ini?'
          : 'Are you sure you want to update sponsor ini?',
      onConfirm: () => {
        if (mode === 'create') {
          mutateCreateSponsor(data);
        } else if (mode === 'update' && id) {
          mutateUpdateSponsor({ id, payload: data });
        }
      },
    });
  };

  useEffect(() => {
    if (dataSponsorById && (mode === 'view' || mode === 'update')) {
      resetSponsorForm(dataSponsorById as unknown as TSponsorForm);
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataSponsorById, mode]);

  return {
    id,
    isUpdate,
    isView,
    dataSponsorById,
    isLoadingSponsorById,
    isLoadingCreateSponsor,
    isLoadingUpdateSponsor,
    onSubmitSponsorForm,
    router,
    mode,
    modalWarningInfo,
    handleSubmitSponsorForm,
    setValueSponsorForm,
    controlSponsorForm,
    errorsSponsorForm,
    watchSponsorForm,
  };
};

const SponsorDetailContext = createContext<ReturnType<typeof useSponsorDetail> | undefined>(
  undefined,
);
export const SponsorDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useSponsorDetail();
  return <SponsorDetailContext.Provider value={value}>{children}</SponsorDetailContext.Provider>;
};
export const useSponsorDetailContext = () => {
  const context = useContext(SponsorDetailContext);
  if (!context) throw new Error('SponsorDetailContext must be used within SponsorDetailProvider');
  return context;
};
export default useSponsorDetailContext;
