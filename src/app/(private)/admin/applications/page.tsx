'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import CAutoComplete from '@/components/atoms/auto-complete';
import { Search } from 'lucide-react';
import useApplicationManagementContext from './hooks';
import ApplicationListSkeleton from './components/applicationListSkeleton';
import ApplicationStatistics from './components/applicationStatistics';
import useGlobalContext from '../../hooks';

export default function Page() {
  const {
    dataApplicationList,
    isLoadingDataApplicationList,
    applicationColumns,
    search,
    setSearch,
    setPage,
    setLimit,
    typeFilter,
    onTypeFilterChange,
    readFilter,
    onReadFilterChange,
  } = useApplicationManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <ApplicationListSkeleton />;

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
            Applications
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">
            Manage incoming talent & staff applications
          </p>
        </div>
      </div>

      <ApplicationStatistics />

      <div className="relative flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="w-full">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search applications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            showClearButton
            onClear={() => setSearch('')}
          />
        </div>
        <div className="w-full sm:w-1/3">
          <CAutoComplete
            variant="dropdown"
            placeholder="Filter by Type"
            options={[
              { label: 'Talent', value: 'talent' },
              { label: 'Staff', value: 'staff' },
            ]}
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, val) => option.value === val.value}
            value={
              typeFilter
                ? {
                    label: typeFilter === 'talent' ? 'Talent' : 'Staff',
                    value: typeFilter,
                  }
                : null
            }
            onChange={(_, val) =>
              onTypeFilterChange((val?.value as '' | 'talent' | 'staff') ?? '')
            }
            showClearButton
            onClear={() => onTypeFilterChange('')}
            inputClassName="bg-ignite-900/30"
          />
        </div>
        <div className="w-full sm:w-1/3">
          <CAutoComplete
            variant="dropdown"
            placeholder="Filter Status"
            options={[
              { label: 'Unread', value: 'unread' },
              { label: 'Read', value: 'read' },
            ]}
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, val) => option.value === val.value}
            value={
              readFilter
                ? {
                    label: readFilter === 'unread' ? 'Unread' : 'Read',
                    value: readFilter,
                  }
                : null
            }
            onChange={(_, val) =>
              onReadFilterChange((val?.value as '' | 'read' | 'unread') ?? '')
            }
            showClearButton
            onClear={() => onReadFilterChange('')}
            inputClassName="bg-ignite-900/30"
          />
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataApplicationList?.data || []}
          columns={applicationColumns}
          loading={isLoadingDataApplicationList}
        />
        <TablePagination
          meta={dataApplicationList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    </div>
  );
}
