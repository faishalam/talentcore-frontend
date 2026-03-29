'use client';
import { createContext, useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useGameById from '@/services/games/useGameById';
import useCreateGame from '@/services/games/useCreateGame';
import useUpdateGame from '@/services/games/useUpdateGame';
import { gameFormSchema, TGameForm } from './validator';

const useGameDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params?.id as string;
  const isEdit = id !== 'create';
  const form = useForm<TGameForm>({ resolver: zodResolver(gameFormSchema), defaultValues: {} });
  const { data: dataGameById, isPending: isLoadingGameById } = useGameById({
    params: { id: isEdit ? id : null },
  });
  const { mutate: mutateCreateGame, isPending: isLoadingCreateGame } = useCreateGame({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      toast.success('Game berhasil dibuat');
      router.push('/admin/games');
    },
    onError: (error) => toast.error(error as string),
  });
  const { mutate: mutateUpdateGame, isPending: isLoadingUpdateGame } = useUpdateGame({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      queryClient.invalidateQueries({ queryKey: ['useGameById', id] });
      toast.success('Game berhasil diperbarui');
      router.push('/admin/games');
    },
    onError: (error) => toast.error(error as string),
  });
  const onSubmit = (data: TGameForm) => {
    if (isEdit) mutateUpdateGame({ id, payload: data });
    else mutateCreateGame(data);
  };
  return {
    id,
    isEdit,
    form,
    dataGameById,
    isLoadingGameById,
    isLoadingCreateGame,
    isLoadingUpdateGame,
    onSubmit,
    router,
  };
};

const GameDetailContext = createContext<ReturnType<typeof useGameDetail> | undefined>(undefined);
export const GameDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGameDetail();
  return <GameDetailContext.Provider value={value}>{children}</GameDetailContext.Provider>;
};
export const useGameDetailContext = () => {
  const context = useContext(GameDetailContext);
  if (!context) throw new Error('GameDetailContext must be used within GameDetailProvider');
  return context;
};
export default useGameDetailContext;
