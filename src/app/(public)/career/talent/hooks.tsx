'use client';
import { createContext, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { talentApplicationSchema, TTalentApplicationForm } from './validator';
import useCreateApplication from '@/services/applications/useCreateApplication';
import usePublicGameList from '@/services/games/usePublicGameList';

const useTalentApplication = () => {
  const router = useRouter();

  const { data: gameList, isPending: isLoadingGames } = usePublicGameList();

  const form = useForm<TTalentApplicationForm>({
    resolver: zodResolver(talentApplicationSchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      game_id: 0,
      ign: '',
      rank: '',
      message: '',
    },
  });

  const { mutate: mutateCreateApplication, isPending: isSubmitting } = useCreateApplication({
    onSuccess: () => {
      toast.success('Pendaftaran berhasil dikirim! Kami akan menghubungi kamu segera.');
      form.reset();
      router.push('/career');
    },
    onError: (error) => {
      const err = error as { message?: string };
      toast.error(err?.message ?? 'Terjadi kesalahan, coba lagi.');
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    mutateCreateApplication(data);
  });

  return {
    form,
    gameList,
    isLoadingGames,
    isSubmitting,
    onSubmit,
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
