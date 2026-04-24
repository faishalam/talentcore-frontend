'use client';

import { useSponsorManagementContext } from '../hooks';
import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import { Search, Plus } from 'lucide-react';

const SponsorListClient = () => {
  const {
    dataSponsorList,
    isLoadingSponsorList,
    sponsorColumnDefs,
    search,
    setSearch,
    setPage,
    setLimit,
    router,
  } = useSponsorManagementContext();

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
            Sponsor Management
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mt-2">Manage sponsor data</p>
        </div>
        <button
          onClick={() => router.push('/admin/sponsors/create')}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-ignite-primary to-ignite-secondary text-ignite-900 text-xs font-black uppercase tracking-widest transition-opacity hover:opacity-90 clip-corner"
        >
          <Plus size={18} />
          <span>Add Sponsor</span>
        </button>
      </div>
      <div className="max-w-sm">
        <CInput
          inputClassName="bg-ignite-900/30"
          icon={<Search size={16} />}
          placeholder="Search sponsors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          showClearButton
          onClear={() => setSearch('')}
        />
      </div>
      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataSponsorList?.data || []}
          columns={sponsorColumnDefs}
          loading={isLoadingSponsorList}
        />
        <TablePagination
          meta={dataSponsorList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    </div>
  );
};

export default SponsorListClient;
