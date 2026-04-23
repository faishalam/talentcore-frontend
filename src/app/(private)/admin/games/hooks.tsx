'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useGameList from '@/services/games/useGameList';
import useDeleteGame from '@/services/games/useGameDelete';
import useGameStatistics from '@/services/games/useGameStatistics';
import { TGameList } from '@/services/games/types';
import { Edit, Trash2, Eye, Shield, Users } from 'lucide-react';
import { IconButton } from '@mui/material';
import { TColumn } from '@/components/molecules/datatable';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useGameManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const modalWarningInfo = useModalWarningInfo();
  const { setGameMode } = useGlobalContext();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const [gameRolesModal, setGameRolesModal] = useState<{
    open: boolean;
    gameName: string;
    roles: TGameList['game_roles'];
  }>({ open: false, gameName: '', roles: [] });

  const [gameTeamsModal, setGameTeamsModal] = useState<{
    open: boolean;
    gameName: string;
    teams: TGameList['teams'];
  }>({ open: false, gameName: '', teams: [] });

  const { data: dataGameList, isPending: isLoadingGameList } = useGameList({
    params: { page, limit, search: debouncedSearch },
  });

  const { data: dataGameStatistics, isPending: isLoadingGameStatistics } = useGameStatistics();

  const { mutate: mutateGameDelete, isPending: isLoadingGameDelete } = useDeleteGame({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGameList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Game deleted successfully');
    },
    onError: (error) => toast.error(error?.message),
  });

  const gameColumnDefs = useMemo<TColumn<TGameList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'photo_url',
        header: 'Photo',
        width: '60px',
        render: (row) =>
          row.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={row.photo_url} alt="" className="w-8 h-8 object-cover clip-corner" />
          ) : (
            <div className="w-8 h-8 bg-ignite-700 clip-corner" />
          ),
      },
      {
        key: 'name',
        header: 'Name',
        render: (row) => <span className="text-white font-bold">{row.name}</span>,
      },
      {
        key: 'description',
        header: 'Description',
      },
      {
        key: 'game_roles',
        header: 'Roles',
        width: '80px',
        render: (row) => {
          const count = row.game_roles?.length ?? 0;
          if (count === 0) {
            return <span className="text-slate-500 text-[10px] italic">No roles</span>;
          }
          return (
            <button
              type="button"
              onClick={() =>
                setGameRolesModal({ open: true, gameName: row.name, roles: row.game_roles })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ignite-secondary/10 border border-ignite-secondary/20 text-ignite-secondary text-[10px] font-bold uppercase tracking-wider hover:bg-ignite-secondary/20 transition-colors cursor-pointer"
            >
              <Shield size={11} />
              {count} role
            </button>
          );
        },
      },
      {
        key: 'teams',
        header: 'Teams',
        width: '80px',
        render: (row) => {
          const count = row.teams?.length ?? 0;
          if (count === 0) {
            return <span className="text-slate-500 text-[10px] italic">No teams</span>;
          }
          return (
            <button
              type="button"
              onClick={() =>
                setGameTeamsModal({ open: true, gameName: row.name, teams: row.teams })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ignite-primary/10 border border-ignite-primary/20 text-ignite-primary text-[10px] font-bold uppercase tracking-wider hover:bg-ignite-primary/20 transition-colors cursor-pointer"
            >
              <Users size={11} />
              {count} tim
            </button>
          );
        },
      },
      {
        key: 'actions',
        header: 'Actions',
        pinned: 'right',
        width: '110px',
        render: (row) => (
          <div className="flex items-center gap-1">
            <IconButton
              size="small"
              color="info"
              onClick={() => {
                setGameMode('view');
                router.push(`/admin/games/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setGameMode('update');
                router.push(`/admin/games/${row.id}`);
              }}
              title="Edit"
            >
              <Edit size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={() => {
                modalWarningInfo.open({
                  title: 'Delete Game',
                  message: `Are you sure you want to delete game "${row.name}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateGameDelete(row.id),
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
    [
      router,
      mutateGameDelete,
      page,
      limit,
      setGameMode,
      modalWarningInfo,
      setGameRolesModal,
      setGameTeamsModal,
    ],
  );

  return {
    dataGameList,
    isLoadingGameList,
    mutateGameDelete,
    isLoadingGameDelete,
    gameColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setGameMode,
    modalWarningInfo,
    dataGameStatistics,
    isLoadingGameStatistics,
    gameRolesModal,
    setGameRolesModal,
    gameTeamsModal,
    setGameTeamsModal,
  };
};

const GameManagementContext = createContext<ReturnType<typeof useGameManagement> | undefined>(
  undefined,
);
export const GameManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGameManagement();
  return <GameManagementContext.Provider value={value}>{children}</GameManagementContext.Provider>;
};
export const useGameManagementContext = () => {
  const context = useContext(GameManagementContext);
  if (!context) throw new Error('GameManagementContext must be used within GameManagementProvider');
  return context;
};
export default useGameManagementContext;
