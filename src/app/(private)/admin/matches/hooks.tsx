'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useMatchList from '@/services/matches/useMatchList';
import useMatchDelete from '@/services/matches/useMatchDelete';
import useMatchUpdate from '@/services/matches/useMatchUpdate';
import useMatchStatistics from '@/services/matches/useMatchStatistics';
import { TMatchList } from '@/services/matches/types';
import { TColumn } from '@/components/molecules/datatable';
import { Edit, Trash2, Gamepad2 } from 'lucide-react';
import { IconButton } from '@mui/material';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useTalentGameFilter from '@/services/talents/useTalentGameFilter';
import useMatchSocket from '@/services/matches/useMatchSocket';
import { TGameList } from '@/services/games/types';

type MatchControlAction = 'set-live' | 'update-score' | 'end-match' | null;

const useMatchManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { setMatchMode } = useGlobalContext();
  const modalWarningInfo = useModalWarningInfo();
  useMatchSocket();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<{ game_id?: string | null; status?: string }>({});
  const debouncedSearch = useDebounce(search, 500);
  const [gameSearch, setGameSearch] = useState('');
  const debouncedGameSearch = useDebounce(gameSearch, 500);

  // Match control modal state — store only ID, derive match from fresh list data
  const [controlMatchId, setControlMatchId] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<MatchControlAction>(null);

  const openMatchControl = (matchId: string) => setControlMatchId(matchId);
  const closeMatchControl = () => {
    setControlMatchId(null);
    setPendingAction(null);
  };

  const { data: dataMatchList, isPending: isLoadingMatchList } = useMatchList({
    params: {
      page,
      limit,
      search: debouncedSearch,
      ...(filter.status && { status: filter.status }),
      ...(filter.game_id && { game_id: filter.game_id }),
    },
    enabled: true,
  });

  const {
    options: gameOptions,
    fetchNextPage: fetchNextGamePage,
    hasNextPage: hasNextGamePage,
    isFetchingNextPage: isFetchingNextGamePage,
  } = useTalentGameFilter({
    params: { search: debouncedGameSearch },
  });

  // Always derive controlMatch from fresh list data
  const controlMatch = controlMatchId
    ? (dataMatchList?.data?.find((m: TMatchList) => m.id === controlMatchId) ?? null)
    : null;

  const { data: dataMatchStatistics, isPending: isLoadingMatchStatistics } = useMatchStatistics();

  const { mutate: mutateMatchDelete, isPending: isLoadingMatchDelete } = useMatchDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      queryClient.invalidateQueries({ queryKey: ['useMatchStatistics'] });
      toast.success('Match deleted successfully');
    },
    onError: (error) => toast.error(error?.message),
  });

  const { mutate: mutateUpdateMatch, isPending: isLoadingUpdateMatch } = useMatchUpdate({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useMatchList'] });
      queryClient.invalidateQueries({ queryKey: ['useMatchStatistics'] });

      if (pendingAction === 'set-live') {
        toast.success('Match sekarang LIVE!');
      } else if (pendingAction === 'update-score') {
        toast.success('Score updated successfully');
      } else if (pendingAction === 'end-match') {
        toast.success('Match telah selesai');
        closeMatchControl();
      }
      setPendingAction(null);
    },
    onError: (error) => {
      toast.error(error?.message);
      setPendingAction(null);
    },
  });

  const handleSetLive = (id: string) => {
    modalWarningInfo.open({
      title: 'Set Match Live',
      message: 'Are you sure you want to change match status to LIVE? Make sure all data is correct.',
      confirmText: 'Set Live',
      cancelText: 'Cancel',
      onConfirm: () => {
        setPendingAction('set-live');
        mutateUpdateMatch({ id, payload: { status: 'live', score_us: 0, score_opponent: 0 } });
      },
    });
  };

  const handleUpdateScore = (id: string, score_us: number, score_opponent: number) => {
    modalWarningInfo.open({
      title: 'Update Skor Match',
      message: 'Are you sure you want to update this match score?',
      confirmText: 'Update Skor',
      cancelText: 'Cancel',
      onConfirm: () => {
        setPendingAction('update-score');
        mutateUpdateMatch({ id, payload: { score_us, score_opponent } });
      },
    });
  };

  const handleEndMatch = (id: string, score_us: number, score_opponent: number) => {
    modalWarningInfo.open({
      title: 'End Match',
      message: 'Are you sure you want to end this match?',
      confirmText: 'End Match',
      cancelText: 'Cancel',
      onConfirm: () => {
        setPendingAction('end-match');
        mutateUpdateMatch({ id, payload: { status: 'past', score_us, score_opponent } });
      },
    });
  };

  const matchColumnDefs = useMemo<TColumn<TMatchList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (_row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'title',
        header: 'Title',
        render: (row) => <span className="text-white font-bold">{row.title}</span>,
      },
      {
        key: 'opponent',
        header: 'Opponent',
        render: (row) => <span>{row.opponent}</span>,
      },
      {
        key: 'team',
        header: 'Team',
        render: (row) => <span className="text-ignite-secondary">{row.team?.name ?? '-'}</span>,
      },
      {
        key: 'game',
        header: 'Game',
        render: (row) => <span className="text-ignite-accent">{row.game?.name ?? '-'}</span>,
      },
      {
        key: 'match_date',
        header: 'Date',
        width: '120px',
        render: (row) => (
          <span>{row.match_date ? new Date(row.match_date).toLocaleDateString('id-ID') : '-'}</span>
        ),
      },
      {
        key: 'score',
        header: 'Score',
        width: '100px',
        render: (row) => (
          <span className="text-white font-bold">
            {row.score_us !== null && row.score_opponent !== null
              ? `${row.score_us} - ${row.score_opponent}`
              : '-'}
          </span>
        ),
      },
      {
        key: 'status',
        header: 'Status',
        width: '120px',
        render: (row) => {
          const color =
            row.status === 'live'
              ? 'bg-red-500/10 text-red-400 border-red-500/20'
              : row.status === 'past'
                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
          return (
            <span
              className={`inline-block px-2 py-1 text-[10px] font-black uppercase tracking-widest border ${color}`}
            >
              {row.status}
            </span>
          );
        },
      },
      {
        key: 'actions',
        header: 'Actions',
        pinned: 'right',
        width: '150px',
        render: (row) => (
          <div className="flex items-center gap-1">
            {row.status !== 'past' && (
              <IconButton
                size="small"
                onClick={() => openMatchControl(row.id)}
                title="Match Control"
                sx={{ color: row.status === 'live' ? '#f87171' : '#60a5fa' }}
              >
                <Gamepad2 size={14} />
              </IconButton>
            )}
            {row?.status !== 'past' && (
              <IconButton
                size="small"
                color="secondary"
                onClick={() => {
                  setMatchMode('update');
                  router.push(`/admin/matches/${row.id}`);
                }}
                title="Edit"
              >
                <Edit size={14} />
              </IconButton>
            )}

            <IconButton
              size="small"
              color="error"
              onClick={() => {
                modalWarningInfo.open({
                  title: 'Delete Match',
                  message: `Are you sure you want to delete match "${row.title}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateMatchDelete(row.id),
                });
              }}
              title="Delete"
            >
              <Trash2 size={14} />
            </IconButton>
          </div>
        ),
      },
    ],
    [router, mutateMatchDelete, openMatchControl, page, limit, setMatchMode, modalWarningInfo],
  );

  return {
    dataMatchList,
    isLoadingMatchList,
    mutateMatchDelete,
    isLoadingMatchDelete,
    isLoadingUpdateMatch,
    // Match control modal
    controlMatch,
    controlMatchId,
    pendingAction,
    openMatchControl,
    closeMatchControl,
    handleSetLive,
    handleUpdateScore,
    handleEndMatch,
    matchColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    filter,
    setFilter,
    router,
    setMatchMode,
    dataMatchStatistics,
    isLoadingMatchStatistics,
    gameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    gameSearch,
    setGameSearch,
  };
};

const MatchManagementContext = createContext<ReturnType<typeof useMatchManagement> | undefined>(
  undefined,
);
export const MatchManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMatchManagement();
  return (
    <MatchManagementContext.Provider value={value}>{children}</MatchManagementContext.Provider>
  );
};
export const useMatchManagementContext = () => {
  const context = useContext(MatchManagementContext);
  if (!context)
    throw new Error('MatchManagementContext must be used within MatchManagementProvider');
  return context;
};
export default useMatchManagementContext;
