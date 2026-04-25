'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { SubmitHandler, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/utils/useDebounce';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useCreateApplication from '@/services/applications/useApplicationCreate';
import useLandingGame from '@/services/landing/useLandingGames';
import { TLandingGame, TLandingGameRole } from '@/services/landing/types';
import { applicationFormTalentSchema, applicationFormStaffSchema } from './validator';
import type { z } from 'zod';

type TTalentForm = z.infer<typeof applicationFormTalentSchema>;
type TStaffForm = z.infer<typeof applicationFormStaffSchema>;

const useCareerApplication = () => {
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();

  const [gameSearch, setGameSearch] = useState('');
  const debouncedGameSearch = useDebounce(gameSearch, 500);

  const { data: dataGameList, isPending: isLoadingDataGameList } = useLandingGame({
    params: { page: 1, limit: 50, search: debouncedGameSearch },
  });

  const gameOptions = useMemo<TLandingGame[]>(() => dataGameList?.data ?? [], [dataGameList]);

  const talentForm = useForm<TTalentForm>({
    resolver: zodResolver(applicationFormTalentSchema),
    mode: 'onChange',
    defaultValues: {
      type: 'talent',
    },
  });

  const watchedGameId = useWatch({ control: talentForm.control, name: 'game_id' });
  const watchedRoleId = useWatch({ control: talentForm.control, name: 'role_id' });

  const selectedGame = useMemo<TLandingGame | null>(
    () => gameOptions.find((g) => g.id === watchedGameId) ?? null,
    [gameOptions, watchedGameId],
  );

  const roleOptions = useMemo<TLandingGameRole[]>(
    () => selectedGame?.game_roles ?? [],
    [selectedGame],
  );

  const onGameChange = (game: TLandingGame | null) => {
    talentForm.setValue('game_id', game?.id ?? '', { shouldValidate: true });
    talentForm.setValue('role_id', '', { shouldValidate: true });
  };

  const onRoleChange = (role: TLandingGameRole | null) => {
    talentForm.setValue('role_id', role?.name ?? '', { shouldValidate: true });
  };

  // ── Staff form ───────────────────────────────────────────────────
  const staffForm = useForm<TStaffForm>({
    resolver: zodResolver(applicationFormStaffSchema),
    mode: 'onChange',
    defaultValues: {
      type: 'staff',
    },
  });

  // ── Mutation ─────────────────────────────────────────────────────
  const { mutate: mutateCreateApplication, isPending: isLoadingCreateApplication } =
    useCreateApplication({
      onSuccess: () => {
        toast.success('Aplikasi berhasil dikirim');
        talentForm.reset({
          type: 'talent',
          game_id: '',
          role_id: '',
          fullname: '',
          email: '',
          phone: '',
          ign: '',
          rank: '',
          experience: '',
        });
        staffForm.reset({
          type: 'staff',
          fullname: '',
          email: '',
          phone: '',
          experience: '',
          cv_url: '',
        });
        router.push('/career');
      },
      onError: (error) => {
        toast.error((error as string) ?? 'Gagal mengirim aplikasi');
      },
    });

  // ── Submit handlers ──────────────────────────────────────────────
  const onSubmitTalent: SubmitHandler<TTalentForm> = (data) => {
    modalWarningInfo.open({
      title: 'Konfirmasi Pengiriman',
      message: 'Apakah anda yakin ingin mengirim aplikasi talent ini?',
      confirmText: 'Kirim',
      cancelText: 'Batal',
      onConfirm: () => mutateCreateApplication({ ...data, type: 'talent' }),
    });
  };

  const onSubmitStaff: SubmitHandler<TStaffForm> = (data) => {
    modalWarningInfo.open({
      title: 'Konfirmasi Pengiriman',
      message: 'Apakah anda yakin ingin mengirim aplikasi staff ini?',
      confirmText: 'Kirim',
      cancelText: 'Batal',
      onConfirm: () => mutateCreateApplication({ ...data, type: 'staff' }),
    });
  };

  return {
    // talent
    talentForm,
    onSubmitTalent,
    gameOptions,
    isLoadingDataGameList,
    selectedGame,
    roleOptions,
    watchedRoleId,
    onGameChange,
    onRoleChange,
    gameSearch,
    setGameSearch,
    // staff
    staffForm,
    onSubmitStaff,
    // shared
    isLoadingCreateApplication,
    router,
  };
};

const CareerApplicationContext = createContext<ReturnType<typeof useCareerApplication> | undefined>(
  undefined,
);

export const CareerApplicationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useCareerApplication();
  return (
    <CareerApplicationContext.Provider value={value}>{children}</CareerApplicationContext.Provider>
  );
};

export const useCareerApplicationContext = () => {
  const context = useContext(CareerApplicationContext);
  if (context === undefined) {
    throw new Error('CareerApplicationContext must be used within CareerApplicationProvider');
  }
  return context;
};

export default useCareerApplicationContext;
