'use client';

import { useMatchManagementContext } from '../hooks';
import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import CButton from '@/components/atoms/button';
import { Search, Plus } from 'lucide-react';
import ModalMatchControl from './modalUpdateStatus';

const statusTabs = [
  { label: 'All', value: '' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Live', value: 'live' },
  { label: 'Past', value: 'past' },
];

const MatchListClient = () => {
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
    controlMatch,
    controlMatchId,
    pendingAction,
    closeMatchControl,
    handleSetLive,
    handleUpdateScore,
    handleEndMatch,
    isLoadingUpdateMatch,
  } = useMatchManagementContext();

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
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
            Match Management
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mt-2">Manage match data</p>
        </div>
        <CButton
          onClick={() => router.push('/admin/matches/create')}
          startIcon={<Plus size={18} />}
        >
          Add Match
        </CButton>
      </div>

      {/* Status filter tabs */}
      <div className="flex items-center gap-2">
        {statusTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => {
              setFilter((prev) => ({ ...prev, status: tab.value }));
              setPage(1);
            }}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest border transition-colors clip-corner ${
              filter === tab.value
                ? 'bg-ignite-primary/10 text-ignite-primary border-ignite-primary/30'
                : 'text-slate-400 border-ignite-700 hover:text-white hover:border-ignite-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-sm">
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
};

export default MatchListClient;
