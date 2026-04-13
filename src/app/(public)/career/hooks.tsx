'use client';
import { createContext, useContext, useState } from 'react';
import { FieldErrors, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useCreateApplication from '@/services/applications/useCreateApplication';
import useGameList from '@/services/games/useGameList';
import { useDebounce } from '@/utils/useDebounce';
import useGameRoleList from '@/services/game-roles/useGameRoleList';
import { applicationFormSchema, TApplicationForm } from './validator';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useTalentApplication = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const debouncedSearch = useDebounce(search, 500);
  const modalWarningInfo = useModalWarningInfo();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
    getValues,
    setValue,
    clearErrors,
    setError,
  } = useForm<TApplicationForm>({
    resolver: zodResolver(applicationFormSchema),
    mode: 'onChange',
  });

  const { data: gamesData, isPending: isLoadingGamesData } = useGameList({
    params: { page, limit: 10, search: debouncedSearch },
  });

  const { data: gamesRolesData, isPending: isLoadingGamesRolesData } = useGameRoleList({
    params: { page, limit: 10, search: debouncedSearch },
  });

  const onSubmit: SubmitHandler<TApplicationForm> = (data) => {
    modalWarningInfo.open({
      title: 'Konfirmasi',
      message: (
        <div>
          <p>Apakah anda yakin ingin mengirim aplikasi ini?</p>
        </div>
      ),
      onConfirm: () => {
        mutateCreateApplication(data);
      },
    });
  };

  const onInvalid = (errors: FieldErrors<TApplicationForm>) => {
    Object.entries(errors).forEach(([, error]) => {
      if (error?.message) {
        toast.error(error.message);
      }
    });
  };

  const { mutate: mutateCreateApplication, isPending: isLoadingCreateApplication } =
    useCreateApplication({
      onSuccess: () => {
        toast.success('Aplikasi berhasil dikirim');
        reset();
      },
      onError: (error) => {
        toast.error(error as string);
      },
    });

  return {
    handleSubmit,
    onSubmit,
    onInvalid,
    errors,
    mutateCreateApplication,
    isLoadingCreateApplication,
    control,
    watch,
    reset,
    getValues,
    setValue,
    clearErrors,
    setError,
    gamesData,
    isLoadingGamesData,
    gamesRolesData,
    isLoadingGamesRolesData,
    search,
    setSearch,
    page,
    setPage,
  };
};

const TalentApplicationContext = createContext<ReturnType<typeof useTalentApplication> | undefined>(
  undefined,
);

export const TalentApplicationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useTalentApplication();
  return (
    <TalentApplicationContext.Provider value={value}>{children}</TalentApplicationContext.Provider>
  );
};

export const useTalentApplicationContext = () => {
  const context = useContext(TalentApplicationContext);
  if (context === undefined) {
    throw new Error('TalentApplicationContext must be used within TalentApplicationProvider');
  }
  return context;
};

export default useTalentApplicationContext;
