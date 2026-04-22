'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import CAutoComplete from '@/components/atoms/auto-complete';
import { Search, Plus } from 'lucide-react';
import useTalentManagementContext from './hooks';
import CButton from '@/components/atoms/button';
import TalentStatistics from './components/talentStatistics';
import TalentListSkeleton from './components/talentListSkeleton';
import TeamMemberModal from './components/teamMemberModal';
import useGlobalContext from '../../hooks';

export default function Page() {
  const {
    dataTalentList,
    isLoadingDataTalentList,
    talentColumns,
    search,
    setSearch,
    setPage,
    setLimit,
    router,
    setTalentFormMode,
    teamMemberModal,
    setTeamMemberModal,
    // Game filter
    gameOptions,
    selectedGame,
    onGameFilterChange,
    setGameSearch,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    // Team filter
    teamOptions,
    selectedTeam,
    onTeamFilterChange,
    setTeamSearch,
    fetchNextTeamPage,
    hasNextTeamPage,
    isFetchingNextTeamPage,
  } = useTalentManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <TalentListSkeleton />;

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
            Talents
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">Manage esport talent data</p>
        </div>
        <CButton
          onClick={() => {
            setTalentFormMode('create');
            localStorage.removeItem('create-talent-form');
            router.push('/admin/talents/create');
          }}
          startIcon={<Plus size={18} />}
        >
          Add Talent
        </CButton>
      </div>

      <TalentStatistics />

      <div className="relative flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="flex flex-row gap-4 w-full">
          <div className="w-full">
            <CInput
              inputClassName="bg-ignite-900/30"
              icon={<Search size={16} />}
              placeholder="Search talents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              showClearButton
              onClear={() => setSearch('')}
            />
          </div>
          <div className="w-full flex gap-4">
            <CAutoComplete
              variant="dropdown"
              placeholder="Filter Game"
              options={gameOptions}
              getOptionLabel={(option) => option.name}
              isOptionEqualToValue={(option, val) => option.id === val.id}
              value={selectedGame}
              onChange={(_, val) => onGameFilterChange(val)}
              onInputChange={(_, val, reason) => {
                if (reason === 'input') setGameSearch(val);
              }}
              showClearButton
              onClear={() => onGameFilterChange(null)}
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
            <CAutoComplete
              variant="dropdown"
              placeholder="Filter Team"
              options={teamOptions}
              getOptionLabel={(option) => option.name}
              isOptionEqualToValue={(option, val) => option.id === val.id}
              value={selectedTeam}
              onChange={(_, val) => onTeamFilterChange(val)}
              onInputChange={(_, val, reason) => {
                if (reason === 'input') setTeamSearch(val);
              }}
              disabled={!selectedGame}
              showClearButton
              onClear={() => onTeamFilterChange(null)}
              ListboxProps={{
                onScroll: (e) => {
                  const target = e.currentTarget;
                  if (
                    target.scrollTop + target.clientHeight >= target.scrollHeight - 10 &&
                    hasNextTeamPage &&
                    !isFetchingNextTeamPage
                  ) {
                    fetchNextTeamPage();
                  }
                },
              }}
              inputClassName="bg-ignite-900/30"
            />
          </div>
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataTalentList?.data || []}
          columns={talentColumns}
          loading={isLoadingDataTalentList}
        />
        <TablePagination
          meta={dataTalentList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>

      <TeamMemberModal
        open={teamMemberModal.open}
        talentName={teamMemberModal.talentName}
        members={teamMemberModal.members}
        onClose={() => setTeamMemberModal({ open: false, talentName: '', members: [] })}
      />
    </div>
  );
}
