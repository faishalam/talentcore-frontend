'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useTeamList from '@/services/teams/useTeamList';
import useTeamDelete from '@/services/teams/useTeamDelete';
import { TTeamList, TTeamMember } from '@/services/teams/types';
import { Edit, Trash2, Eye, Users, Gamepad2 } from 'lucide-react';
import { IconButton } from '@mui/material';
import { TColumn } from '@/components/molecules/datatable';
import useGlobalContext from '../../hooks';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useTeamStatistics from '@/services/teams/useTeamStatistics';
import useTalentGameFilter from '@/services/talents/useTalentGameFilter';

const useTeamManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { setTeamMode } = useGlobalContext();
  const modalWarningInfo = useModalWarningInfo();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const [gameSearch, setGameSearch] = useState('');
  const debouncedGameSearch = useDebounce(gameSearch, 500);
  const [filter, setFilter] = useState<{ game_id: string }>({
    game_id: '',
  });

  const [teamMembersModal, setTeamMembersModal] = useState<{
    open: boolean;
    teamName: string;
    members: TTeamMember[];
  }>({ open: false, teamName: '', members: [] });

  const { data: dataTeamList, isPending: isLoadingTeamList } = useTeamList({
    params: { page, limit, search: debouncedSearch, game_id: filter.game_id },
  });

  const { data: dataTeamStatistics, isPending: isLoadingTeamStatistics } = useTeamStatistics();

  const { mutate: mutateTeamDelete, isPending: isLoadingTeamDelete } = useTeamDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTeamList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Team deleted successfully');
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  const {
    options: gameOptions,
    fetchNextPage: fetchNextGamePage,
    hasNextPage: hasNextGamePage,
    isFetchingNextPage: isFetchingNextGamePage,
    isPending: isLoadingGameOptions,
  } = useTalentGameFilter({
    params: { search: debouncedGameSearch, limit: 5 },
  });

  const teamColumnDefs = useMemo<TColumn<TTeamList>[]>(
    () => [
      {
        key: 'index',
        header: 'No',
        width: '50px',
        pinned: 'left',
        render: (row, index) => <span>{(page - 1) * limit + index + 1}</span>,
      },
      {
        key: 'logo_url',
        header: 'Logo',
        width: '60px',
        render: (row) =>
          row.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={row.logo_url} alt="" className="w-8 h-8 object-cover clip-corner" />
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
        key: 'game_name',
        header: 'Game',
        render: (row) => {
          const gameName = row.game_name || row.team_members?.[0]?.game_name;
          if (!gameName) {
            return <span className="text-slate-500 text-[10px] italic">No game</span>;
          }
          return (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-ignite-accent uppercase tracking-wider">
              <Gamepad2 size={11} />
              {gameName}
            </span>
          );
        },
      },
      {
        key: 'team_members',
        header: 'Members',
        width: '100px',
        render: (row) => {
          const count = row.team_members?.length ?? 0;
          if (count === 0) {
            return <span className="text-slate-500 text-[10px] italic">No members</span>;
          }
          return (
            <button
              type="button"
              onClick={() =>
                setTeamMembersModal({
                  open: true,
                  teamName: row.name,
                  members: row.team_members,
                })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ignite-secondary/10 border border-ignite-secondary/20 text-ignite-secondary text-[10px] font-bold uppercase tracking-wider hover:bg-ignite-secondary/20 transition-colors cursor-pointer"
            >
              <Users size={11} />
              {count} member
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
                setTeamMode('view');
                router.push(`/admin/teams/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setTeamMode('update');
                router.push(`/admin/teams/${row.id}`);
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
                  title: 'Delete Team',
                  message: `Are you sure you want to delete team "${row.name}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateTeamDelete(row.id),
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
    [router, mutateTeamDelete, page, limit, setTeamMode, modalWarningInfo, setTeamMembersModal],
  );

  return {
    dataTeamList,
    isLoadingTeamList,
    mutateTeamDelete,
    isLoadingTeamDelete,
    teamColumnDefs,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setTeamMode,
    teamMembersModal,
    setTeamMembersModal,
    dataTeamStatistics,
    isLoadingTeamStatistics,
    gameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    gameSearch,
    setGameSearch,
    filter,
    setFilter,
  };
};

const TeamManagementContext = createContext<ReturnType<typeof useTeamManagement> | undefined>(
  undefined,
);

export const TeamManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTeamManagement();
  return <TeamManagementContext.Provider value={value}>{children}</TeamManagementContext.Provider>;
};

export const useTeamManagementContext = () => {
  const context = useContext(TeamManagementContext);
  if (!context) throw new Error('TeamManagementContext must be used within TeamManagementProvider');
  return context;
};

export default useTeamManagementContext;
