'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import { Search, Plus } from 'lucide-react';
import useTeamManagementContext from './hooks';
import CButton from '@/components/atoms/button';
import TeamListSkeleton from './components/teamListSkeleton';
import TeamMembersModal from './components/teamMembersModal';
import TeamStatistics from './components/teamStatistics';
import useGlobalContext from '../../hooks';
import CAutoComplete from '@/components/atoms/auto-complete';

export default function Page() {
  const {
    dataTeamList,
    isLoadingTeamList,
    teamColumnDefs,
    search,
    setSearch,
    setPage,
    setLimit,
    router,
    setTeamMode,
    teamMembersModal,
    setTeamMembersModal,
    gameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    gameSearch,
    filter,
    setFilter,
    setGameSearch,
  } = useTeamManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <TeamListSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-[2px] bg-ignite-primary"></div>
            <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
              Manage
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter">
            Teams
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">Manage esport team data</p>
        </div>
        <CButton
          onClick={() => {
            setTeamMode('create');
            localStorage.removeItem('create-team-form');
            router.push('/admin/teams/create');
          }}
          startIcon={<Plus size={18} />}
        >
          Add Team
        </CButton>
      </div>

      <TeamStatistics />

      <div className="relative flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="w-full flex flex-row md:flex-row gap-4">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search teams..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            showClearButton
            onClear={() => setSearch('')}
          />
          <CAutoComplete
            variant="dropdown"
            placeholder="Filter Game"
            options={gameOptions}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(option, val) => option.id === val.id}
            value={gameOptions.find((option) => option.id === filter.game_id) || null}
            onChange={(_, val) => setFilter((prev) => ({ ...prev, game_id: val?.id || '' }))}
            onInputChange={(_, val, reason) => {
              if (reason === 'input') setGameSearch(val);
            }}
            showClearButton
            onClear={() => setFilter((prev) => ({ ...prev, game_id: '' }))}
            ListboxProps={{
              onScroll: (e) => {
                const target = e.currentTarget;
                if (
                  target.scrollTop + target.clientHeight >= target.scrollHeight - 10 &&
                  hasNextGamePage &&
                  !isFetchingNextGamePage
                ) {
                  fetchNextGamePage();
                }
              },
            }}
            inputClassName="bg-ignite-900/30"
          />
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataTeamList?.data || []}
          columns={teamColumnDefs}
          loading={isLoadingTeamList}
        />
        <TablePagination
          meta={dataTeamList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>

      {teamMembersModal.open && (
        <TeamMembersModal
          open={teamMembersModal.open}
          teamName={teamMembersModal.teamName}
          members={teamMembersModal.members}
          onClose={() => setTeamMembersModal({ open: false, teamName: '', members: [] })}
        />
      )}
    </div>
  );
}
