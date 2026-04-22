'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import { Search } from 'lucide-react';
import useInquiryManagementContext from './hooks';
import InquiryListSkeleton from './components/inquiryListSkeleton';
import InquiryStatistics from './components/inquiryStatistics';
import useGlobalContext from '../../hooks';

export default function Page() {
  const {
    dataInquiriesList,
    isLoadingDataInquiriesList,
    inquiryColumns,
    search,
    setSearch,
    setPage,
    setLimit,
    readFilter,
    onReadFilterChange,
  } = useInquiryManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <InquiryListSkeleton />;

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
            Inquiries
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">
            Manage contact messages from website visitors
          </p>
        </div>
      </div>

      <InquiryStatistics />

      <div className="relative flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="flex flex-row gap-4 w-full">
          <div className="w-full">
            <CInput
              inputClassName="bg-ignite-900/30"
              icon={<Search size={16} />}
              placeholder="Search messages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              showClearButton
              onClear={() => setSearch('')}
            />
          </div>
          <div className="flex gap-2">
            {(['', 'unread', 'read'] as const).map((value) => {
              const label =
                value === '' ? 'All' : value === 'unread' ? 'Unread' : 'Read';
              const active = readFilter === value;
              return (
                <button
                  key={value || 'all'}
                  type="button"
                  onClick={() => onReadFilterChange(value)}
                  className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest border transition-colors ${
                    active
                      ? 'bg-ignite-primary text-black border-ignite-primary'
                      : 'bg-ignite-900/30 text-slate-300 border-ignite-700 hover:border-ignite-primary/50 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataInquiriesList?.data || []}
          columns={inquiryColumns}
          loading={isLoadingDataInquiriesList}
        />
        <TablePagination
          meta={dataInquiriesList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    </div>
  );
}
