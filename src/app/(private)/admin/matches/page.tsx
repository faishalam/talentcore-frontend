'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import { Search, Plus } from 'lucide-react';
import useMatchManagementContext from './hooks';
import CButton from '@/components/atoms/button';
import MatchStatistics from './components/matchStatistics';
import MatchListSkeleton from './components/matchListSkeleton';
import ModalMatchControl from './components/modalUpdateStatus';
import useGlobalContext from '../../hooks';
import CAutoComplete from '@/components/atoms/auto-complete';

const statusTabs = [
  { label: 'All', value: '' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Live', value: 'live' },
  { label: 'Past', value: 'past' },
];

export default function Page() {
  const {
    dataMatchList,
    isLoadingMatchList,
    matchColumnDefs,
    search,
    setSearch,
    setPage,
    setLimit,
    filter,
    setFilter,
    router,
    setMatchMode,
    controlMatch,
    controlMatchId,
    pendingAction,
    closeMatchControl,
    handleSetLive,
    handleUpdateScore,
    handleEndMatch,
    isLoadingUpdateMatch,
    gameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    dataMatchStatistics,
    isLoadingMatchStatistics,
    gameSearch,
    setGameSearch,
  } = useMatchManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <MatchListSkeleton />;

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
            Matches
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">
            Manage esport match data
          </p>
        </div>
        <CButton
          onClick={() => {
            setMatchMode('create');
            localStorage.removeItem('create-match-form');
            router.push('/admin/matches/create');
          }}
          startIcon={<Plus size={18} />}
        >
          Add Match
        </CButton>
      </div>

      <MatchStatistics />

      {/* Status filter tabs */}
      {/* <div className="flex items-center gap-2">
        {statusTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => {
              setStatusFilter(tab.value);
              setPage(1);
            }}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest border transition-colors clip-corner ${
              statusFilter === tab.value
                ? 'bg-ignite-primary/10 text-ignite-primary border-ignite-primary/30'
                : 'text-slate-400 border-ignite-700 hover:text-white hover:border-ignite-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div> */}

      <div className="relative flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="w-full md:w-full">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search matches..."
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
            onChange={(_, val) => setFilter((prev) => ({ ...prev, game_id: val?.id }))}
            onInputChange={(_, val, reason) => {
              if (reason === 'input') setGameSearch(val);
            }}
            value={gameOptions.find((option) => option.id === filter.game_id) || null}
            showClearButton
            onClear={() => {
              setFilter((prev) => ({ ...prev, game_id: null }));
              setGameSearch('');
            }}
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
            placeholder="Filter Status"
            options={[
              { label: 'Live', value: 'live' },
              { label: 'Upcoming', value: 'upcoming' },
              { label: 'Past', value: 'past' },
            ]}
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, val) => option.value === val.value}
            value={
              filter.status
                ? {
                    label: filter.status.charAt(0).toUpperCase() + filter.status.slice(1),
                    value: filter.status,
                  }
                : null
            }
            onChange={(_, val) => {
              setFilter((prev) => ({ ...prev, status: val?.value ?? undefined }));
              setPage(1);
            }}
            showClearButton
            onClear={() => {
              setFilter((prev) => ({ ...prev, status: undefined }));
              setPage(1);
            }}
            inputClassName="bg-ignite-900/30"
          />
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataMatchList?.data || []}
          columns={matchColumnDefs}
          loading={isLoadingMatchList}
        />
        <TablePagination
          meta={dataMatchList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>

      <ModalMatchControl
        isOpen={!!controlMatchId}
        match={controlMatch}
        isLoading={isLoadingUpdateMatch}
        pendingAction={pendingAction}
        onSetLive={handleSetLive}
        onUpdateScore={handleUpdateScore}
        onEndMatch={handleEndMatch}
        onClose={closeMatchControl}
      />
    </div>
  );
}
