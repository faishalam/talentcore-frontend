'use client';
import useFormPersist from 'react-hook-form-persist';
import { createContext, useContext, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import useMatchById from '@/services/matches/useMatchById';
import useMatchCreate from '@/services/matches/useMatchCreate';
import useMatchUpdate from '@/services/matches/useMatchUpdate';
import useTalentGameFilter from '@/services/talents/useTalentGameFilter';
import useGameById from '@/services/games/useGameById';
import { matchFormSchema, TMatchForm } from './validator';
import { useDebounce } from '@/utils/useDebounce';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useMatchDetail = () => {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();
  const id = params?.id as string;
  const isCreate = id === 'create';
  const mode = isCreate ? 'create' : 'update';

  const [gameSearch, setGameSearch] = useState('');
  const debouncedGameSearch = useDebounce(gameSearch, 500);

  const {
    handleSubmit: handleSubmitMatchForm,
    setValue: setValueMatchForm,
    watch: watchMatchForm,
    control: controlMatchForm,
    reset: resetMatchForm,
    formState: { errors: errorsMatchForm },
  } = useForm<TMatchForm>({
    resolver: zodResolver(matchFormSchema),
    defaultValues: {
      status: 'upcoming',
      score_us: null,
      score_opponent: null,
    },
  });

  const PERSIST_KEY = 'create-match-form';

  useFormPersist(PERSIST_KEY, {
    watch: watchMatchForm,
    setValue: setValueMatchForm,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  });

  const { data: dataMatchById, isPending: isLoadingMatchById } = useMatchById(
    !isCreate ? { params: { id } } : undefined,
  );

  const {
    options: gameOptions,
    fetchNextPage: fetchNextGamePage,
    hasNextPage: hasNextGamePage,
    isFetchingNextPage: isFetchingNextGamePage,
    isPending: isLoadingGameOptions,
  } = useTalentGameFilter({
    params: { search: debouncedGameSearch, limit: 10 },
  });

  const selectedGameId = watchMatchForm('game_id');
  const isGameInOptions = gameOptions.some((g) => g.id === selectedGameId);

  const { data: dataGameById } = useGameById(
    selectedGameId && !isGameInOptions ? { params: { id: selectedGameId } } : undefined,
  );

  const selectedGame = gameOptions.find((g) => g.id === selectedGameId) ?? dataGameById ?? null;
  const teams = selectedGame?.teams ?? [];

  const { mutate: mutateCreateMatch, isPending: isLoadingCreateMatch } = useMatchCreate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      queryClient.invalidateQueries({ queryKey: ['useMatchStatistics'] });
      toast.success('Match created successfully');
      if (typeof window !== 'undefined') localStorage.removeItem(PERSIST_KEY);
      router.push('/admin/matches');
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: mutateUpdateMatch, isPending: isLoadingUpdateMatch } = useMatchUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      queryClient.invalidateQueries({ queryKey: ['useMatchStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useMatchById', id] });
      toast.success('Match updated successfully');
      router.push('/admin/matches');
    },
    onError: (error) => toast.error(error?.message),
  });

  const onSubmitMatchForm = (data: TMatchForm) => {
    modalWarningInfo.open({
      title: isCreate ? 'Create Match' : 'Update Match',
      message: isCreate
        ? 'Are you sure you want to create match ini?'
        : 'Are you sure you want to update match ini?',
      onConfirm: () => {
        if (isCreate) {
          mutateCreateMatch(data);
        } else {
          mutateUpdateMatch({ id, payload: data });
        }
      },
    });
  };

  useEffect(() => {
    if (dataMatchById && !isCreate) {
      resetMatchForm({
        title: dataMatchById.title || '',
        team_id: dataMatchById.team_id || '',
        game_id: dataMatchById.game_id || '',
        match_date: dataMatchById.match_date
          ? new Date(dataMatchById.match_date).toISOString().slice(0, 16)
          : '',
        opponent: dataMatchById.opponent || '',
        status: (dataMatchById.status as 'upcoming' | 'live' | 'past') || 'upcoming',
        score_us: dataMatchById.score_us ?? null,
        score_opponent: dataMatchById.score_opponent ?? null,
      });
      if (typeof window !== 'undefined') {
        localStorage.removeItem(PERSIST_KEY);
      }
    }
  }, [dataMatchById, isCreate, resetMatchForm]);

  useEffect(() => {
    if (selectedGame && !gameSearch) {
      setGameSearch(selectedGame.name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGame]);

  useEffect(() => {
    if (watchMatchForm('status') === 'live') {
      setValueMatchForm('score_us', null);
      setValueMatchForm('score_opponent', null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchMatchForm('status')]);

  return {
    id,
    isCreate,
    mode,
    dataMatchById,
    isLoadingMatchById,
    handleSubmitMatchForm,
    setValueMatchForm,
    watchMatchForm,
    controlMatchForm,
    errorsMatchForm,
    onSubmitMatchForm,
    isLoadingCreateMatch,
    isLoadingUpdateMatch,
    teams,
    gameOptions,
    isLoadingGameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    selectedGame,
    gameSearch,
    setGameSearch,
    router,
  };
};

const MatchDetailContext = createContext<ReturnType<typeof useMatchDetail> | undefined>(undefined);
export const MatchDetailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMatchDetail();
  return <MatchDetailContext.Provider value={value}>{children}</MatchDetailContext.Provider>;
};
export const useMatchDetailContext = () => {
  const context = useContext(MatchDetailContext);
  if (!context) throw new Error('MatchDetailContext must be used within MatchDetailProvider');
  return context;
};
export default useMatchDetailContext;
