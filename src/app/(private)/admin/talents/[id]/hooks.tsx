'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useTalentById from '@/services/talents/useTalentById';
import useTalentCreate from '@/services/talents/useTalentCreate';
import useTalentUpdate from '@/services/talents/useTalentUpdate';
import { talentFormSchema, TTalentForm } from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useTalentDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const { id } = useParams() as { id: string };
  const { talentFormMode: mode } = useGlobalContext();
  const isUpdate = mode === 'update';

  const {
    handleSubmit: handleSubmitTalentForm,
    setValue: setValuleTalentForm,
    watch: watchTalentForm,
    control: controlTalentForm,
    reset: resetTalentForm,
    formState: { errors: errorsTalentForm },
  } = useForm<TTalentForm>({
    resolver: zodResolver(talentFormSchema),
  });

  const PERSIST_KEY = 'create-talent-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchTalentForm,
    setValue: setValuleTalentForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const isView = mode === 'view';

  const { data: dataTalentById, isPending: isLoadingTalentById } = useTalentById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  const { mutate: mutateTalentCreate, isPending: isLoadingTalentCreate } = useTalentCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Talent created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/talents');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUpdateTalent, isPending: isLoadingUpdateTalent } = useTalentUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentById', id] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Talent updated successfully');
      router.push('/admin/talents');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const {
    fields: achievementFields,
    append: appendAchievement,
    remove: removeAchievement,
  } = useFieldArray({
    control: controlTalentForm,
    name: 'achievements',
  });

  const onAddAchievementRow = () => {
    appendAchievement({ title: '', description: '' });
  };

  const onSubmitTalentForm = (data: TTalentForm) => {
    modalWarningInfo.open({
      title: mode === 'create' ? 'Create Talent' : 'Update Talent',
      message:
        mode === 'create'
          ? 'Are you sure you want to create talent ini?'
          : 'Are you sure you want to update talent ini?',
      onConfirm: () => {
        if (mode === 'create') {
          mutateTalentCreate(data);
        } else if (mode === 'update' && id) {
          mutateUpdateTalent({ id, payload: data });
        }
      },
    });
  };

  useEffect(() => {
    if (dataTalentById && (mode === 'view' || mode === 'update')) {
      resetTalentForm(dataTalentById as unknown as TTalentForm);
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataTalentById, mode]);
  return {
    id,
    isUpdate,
    dataTalentById,
    isLoadingTalentById,
    isLoadingTalentCreate,
    isLoadingUpdateTalent,
    onSubmitTalentForm,
    router,
    mode,
    handleSubmitTalentForm,
    setValuleTalentForm,
    controlTalentForm,
    errorsTalentForm,
    watchTalentForm,
    // Achievement useFieldArray
    achievementFields,
    appendAchievement,
    removeAchievement,
    onAddAchievementRow,
  };
};

const TalentDetailContext = createContext<ReturnType<typeof useTalentDetail> | undefined>(
  undefined,
);

export const TalentDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTalentDetail();
  return <TalentDetailContext.Provider value={value}>{children}</TalentDetailContext.Provider>;
};

export const useTalentDetailContext = () => {
  const context = useContext(TalentDetailContext);
  if (context === undefined) {
    throw new Error('TalentDetailContext must be used within TalentDetailProvider');
  }
  return context;
};

export default useTalentDetailContext;
