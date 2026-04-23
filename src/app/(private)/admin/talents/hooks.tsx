'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import { TTalentList } from '@/services/talents/types';
import { TColumn } from '@/components/molecules/datatable';
import { Edit, Trash2, Eye, Users } from 'lucide-react';
import { IconButton } from '@mui/material';
import useTalentList from '@/services/talents/useTalentList';
import useGlobalContext from '../../hooks';
import useTalentDelete from '@/services/talents/useTalentDelete';
import useTalentStatistics from '@/services/talents/useTalentStatistics';
import useTalentGameFilter from '@/services/talents/useTalentGameFilter';
import { TGameList } from '@/services/games/types';
import useTalentTeamFilter, { TTalentTeamOption } from '@/services/talents/useTalentTeamFilter';
import { TTalentTeamMember } from '@/services/talents/types';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';

const useTalentManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const modalWarningInfo = useModalWarningInfo();
  const [filter, setFilter] = useState<{ game_id: string; team_id: string }>({
    game_id: '',
    team_id: '',
  });
  const [gameSearch, setGameSearch] = useState('');
  const debouncedGameSearch = useDebounce(gameSearch, 500);
  const [teamSearch, setTeamSearch] = useState('');
  const debouncedTeamSearch = useDebounce(teamSearch, 500);
  const [selectedGame, setSelectedGame] = useState<TGameList | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<TTalentTeamOption | null>(null);
  const { setTalentMode: setTalentFormMode } = useGlobalContext();
  const [teamMemberModal, setTeamMemberModal] = useState<{
    open: boolean;
    talentName: string;
    members: TTalentTeamMember[];
  }>({ open: false, talentName: '', members: [] });

  const {
    options: gameOptions,
    fetchNextPage: fetchNextGamePage,
    hasNextPage: hasNextGamePage,
    isFetchingNextPage: isFetchingNextGamePage,
  } = useTalentGameFilter({
    params: { search: debouncedGameSearch },
  });

  const {
    options: teamOptions,
    fetchNextPage: fetchNextTeamPage,
    hasNextPage: hasNextTeamPage,
    isFetchingNextPage: isFetchingNextTeamPage,
  } = useTalentTeamFilter({
    params: { game_id: filter.game_id, search: debouncedTeamSearch },
    enabled: !!filter.game_id,
  });

  const onGameFilterChange = (game: TGameList | null) => {
    setSelectedGame(game);
    setSelectedTeam(null);
    setFilter({ game_id: game?.id ?? '', team_id: '' });
    setPage(1);
  };

  const onTeamFilterChange = (team: TTalentTeamOption | null) => {
    setSelectedTeam(team);
    setFilter((prev) => ({ ...prev, team_id: team?.id ?? '' }));
    setPage(1);
  };

  const { data: dataTalentList, isPending: isLoadingDataTalentList } = useTalentList({
    params: {
      page,
      limit,
      search: debouncedSearch,
      game_id: filter.game_id,
      team_id: filter.team_id,
    },
  });

  const { data: dataTalentStatistics, isPending: isLoadingTalentStatistics } =
    useTalentStatistics();

  const { mutate: mutateDeleteTalent, isPending: isLoadingDeleteTalent } = useTalentDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      queryClient.invalidateQueries({ queryKey: ['useTeamStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useGameStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useTalentStatistics'] });
      toast.success('Talent deleted successfully');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const talentColumns = useMemo<TColumn<TTalentList>[]>(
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
        key: 'ign',
        header: 'IGN',
        render: (row) => <span className="text-white font-bold">{row.ign}</span>,
      },
      { key: 'fullname', header: 'Fullname' },
      {
        key: 'teams',
        header: 'Teams',
        render: (row) => {
          const count = row.team_members?.length ?? 0;
          if (count === 0) {
            return <span className="text-slate-500 text-[10px] italic">No team</span>;
          }
          return (
            <button
              type="button"
              onClick={() =>
                setTeamMemberModal({
                  open: true,
                  talentName: row.ign,
                  members: row.team_members,
                })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ignite-secondary/10 border border-ignite-secondary/20 text-ignite-secondary text-[10px] font-bold uppercase tracking-wider hover:bg-ignite-secondary/20 transition-colors cursor-pointer"
            >
              <Users size={11} />
              {count} tim
            </button>
          );
        },
      },
      {
        key: 'rank',
        header: 'Rank',
        render: (row) => <span className="text-ignite-accent">{row.rank}</span>,
      },
      { key: 'kda', header: 'KDA' },
      {
        key: 'winrate',
        header: 'Winrate',
        render: (row) => <span className="text-ignite-secondary">{row.winrate}</span>,
      },
      { key: 'total_match', header: 'Total Match' },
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
                setTalentFormMode('view');
                router.push(`/admin/talents/${row.id}`);
              }}
              title="View"
            >
              <Eye size={14} />
            </IconButton>
            <IconButton
              size="small"
              color="secondary"
              onClick={() => {
                setTalentFormMode('update');
                router.push(`/admin/talents/${row.id}`);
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
                  title: 'Delete Talent',
                  message: `Are you sure you want to delete talent "${row.ign}"? This action cannot be undone.`,
                  confirmText: 'Delete',
                  cancelText: 'Cancel',
                  onConfirm: () => mutateDeleteTalent(row.id),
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
    [router, mutateDeleteTalent, page, limit, modalWarningInfo, setTalentFormMode],
  );

  return {
    dataTalentStatistics,
    isLoadingTalentStatistics,
    dataTalentList,
    isLoadingDataTalentList,
    mutateDeleteTalent,
    isLoadingDeleteTalent,
    talentColumns,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    router,
    setTalentFormMode,
    teamMemberModal,
    setTeamMemberModal,
    // Game filter
    gameOptions,
    selectedGame,
    onGameFilterChange,
    gameSearch,
    setGameSearch,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    // Team filter
    teamOptions,
    selectedTeam,
    onTeamFilterChange,
    teamSearch,
    setTeamSearch,
    fetchNextTeamPage,
    hasNextTeamPage,
    isFetchingNextTeamPage,
  };
};

const TalentManagementContext = createContext<ReturnType<typeof useTalentManagement> | undefined>(
  undefined,
);

export const TalentManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTalentManagement();
  return (
    <TalentManagementContext.Provider value={value}>{children}</TalentManagementContext.Provider>
  );
};

export const useTalentManagementContext = () => {
  const context = useContext(TalentManagementContext);
  if (context === undefined) {
    throw new Error('TalentManagementContext must be used within TalentManagementProvider');
  }
  return context;
};

export default useTalentManagementContext;
