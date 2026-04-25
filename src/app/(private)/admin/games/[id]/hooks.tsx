'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useGameById from '@/services/games/useGameById';
import useCreateGame from '@/services/games/useGameCreate';
import useUpdateGame from '@/services/games/useGameUpdate';
import { gameFormSchema, TGameForm } from './validator';
import useGlobalContext from '@/app/(private)/hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useUploadPhoto from '@/services/games/useGameUpload';

const useGameDetail = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams() as { id: string };
  const { gameFormMode: mode } = useGlobalContext();
  const isUpdate = mode === 'update';
  const isView = mode === 'view';
  const modalWarningInfo = useModalWarningInfo();
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);

  const {
    handleSubmit: handleSubmitGameForm,
    setValue: setValueGameForm,
    watch: watchGameForm,
    control: controlGameForm,
    reset: resetGameForm,
    formState: { errors: errorsGameForm },
  } = useForm<TGameForm>({
    resolver: zodResolver(gameFormSchema),
  });

  const PERSIST_KEY = 'create-game-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchGameForm,
    setValue: setValueGameForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const { data: dataGameById, isPending: isLoadingGameById } = useGameById(
    isUpdate || isView ? { params: { id } } : undefined,
  );

  const { mutate: mutateCreateGame, isPending: isLoadingCreateGame } = useCreateGame({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Game created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/games');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUpdateGame, isPending: isLoadingUpdateGame } = useUpdateGame({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      queryClient.invalidateQueries({ queryKey: ['useGameById', id] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Game updated successfully');
      router.push('/admin/games');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const { mutate: mutateUploadPhoto, isPending: isLoadingUploadPhoto } = useUploadPhoto({
    onSuccess: (data) => {
      setValueGameForm('preview_url', data.preview_url, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setValueGameForm('photo_url', data.presign_url, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setPhotoPreviewUrl(data.preview_url);
      toast.success('Photo uploaded successfully');
    },
    onError: () => {
      toast.error('Failed to upload photo');
    },
  });

  const {
    fields: gameRoleFields,
    append: appendGameRole,
    remove: removeGameRole,
  } = useFieldArray({
    control: controlGameForm,
    name: 'game_roles',
  });

  const onAddGameRoleRow = () => {
    appendGameRole({ name: '', description: '' });
  };

  const onSubmitGameForm = (data: TGameForm) => {
    console.log(data, '<< data submit game form');
    modalWarningInfo.open({
      title: mode === 'create' ? 'Create Game' : 'Update Game',
      message:
        mode === 'create'
          ? 'Are you sure you want to create game ini?'
          : 'Are you sure you want to update game ini?',
      onConfirm: () => {
        if (mode === 'create') {
          mutateCreateGame(data);
        } else if (mode === 'update' && id) {
          mutateUpdateGame({ id, payload: data });
        }
      },
    });
  };

  useEffect(() => {
    if (dataGameById && (mode === 'view' || mode === 'update')) {
      resetGameForm(dataGameById as unknown as TGameForm);
      setValueGameForm('preview_url', dataGameById.photo_url, {
        shouldDirty: true,
        shouldValidate: true,
      });
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataGameById, mode]);

  return {
    id,
    isUpdate,
    mutateUploadPhoto,
    isLoadingUploadPhoto,
    photoPreviewUrl,
    isView,
    dataGameById,
    isLoadingGameById,
    isLoadingCreateGame,
    isLoadingUpdateGame,
    onSubmitGameForm,
    router,
    mode,
    modalWarningInfo,
    handleSubmitGameForm,
    setValueGameForm,
    controlGameForm,
    errorsGameForm,
    watchGameForm,
    gameRoleFields,
    appendGameRole,
    removeGameRole,
    onAddGameRoleRow,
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
