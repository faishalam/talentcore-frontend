'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import { Search, Plus } from 'lucide-react';
import useOfficeManagementContext from './hooks';
import CButton from '@/components/atoms/button';
import useGlobalContext from '../../hooks';
import OfficeListSkeleton from './components/officeListSkeleton';
import OfficeStatistics from './components/officeStatistics';

export default function OfficesPage() {
  const {
    dataOfficeList,
    isLoadingOfficeList,
    officeColumnDefs,
    search,
    setSearch,
    setPage,
    setLimit,
    router,
    setOfficeMode,
  } = useOfficeManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <OfficeListSkeleton />;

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
            Office Management
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">
            Manage TalentCore office locations across Indonesia
          </p>
        </div>
        <CButton
          onClick={() => {
            setOfficeMode('create');
            localStorage.removeItem('create-office-form');
            router.push('/admin/offices/create');
          }}
          startIcon={<Plus size={18} />}
        >
          Add Office
        </CButton>
      </div>

      <OfficeStatistics />

      <div className="relative w-full flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="w-full sm:w-1/3">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            showClearButton
            onClear={() => setSearch('')}
          />
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataOfficeList?.data || []}
          columns={officeColumnDefs}
          loading={isLoadingOfficeList}
        />
        <TablePagination
          meta={dataOfficeList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    </div>
  );
}
