'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import { Search, Plus } from 'lucide-react';
import useNewsManagementContext from './hooks';
import CButton from '@/components/atoms/button';
import useGlobalContext from '../../hooks';
import NewsListSkeleton from './components/newsListSkeleton';
import NewsStatistics from './components/newsStatistics';
import CAutoComplete from '@/components/atoms/auto-complete';

export default function NewsPage() {
  const {
    dataNewsList,
    isLoadingNewsList,
    newsColumnDefs,
    search,
    setSearch,
    setPage,
    setLimit,
    router,
    setNewsMode,
    filter,
    setFilter,
  } = useNewsManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <NewsListSkeleton />;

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
            News Management
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">
            Manage news and program articles
          </p>
        </div>
        <CButton
          onClick={() => {
            setNewsMode('create');
            localStorage.removeItem('create-news-form');
            router.push('/admin/news/create');
          }}
          startIcon={<Plus size={18} />}
        >
          Add News
        </CButton>
      </div>

      <NewsStatistics />

      <div className="relative w-full flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="w-full">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            showClearButton
            onClear={() => setSearch('')}
          />
        </div>
        <div className='w-1/2'>
          <CAutoComplete
            variant="dropdown"
            placeholder="Filter by Type"
            options={[
              { label: 'Program', value: 'program' },
              { label: 'News', value: 'news' },
            ]}
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, val) => option.value === val.value}
            value={
              filter.type
                ? {
                    label: filter.type.charAt(0).toUpperCase() + filter.type.slice(1),
                    value: filter.type,
                  }
                : null
            }
            onChange={(_, val) => {
              setFilter((prev) => ({ ...prev, type: val?.value ?? undefined }));
              setPage(1);
            }}
            showClearButton
            onClear={() => {
              setFilter((prev) => ({ ...prev, type: undefined }));
              setPage(1);
            }}
            inputClassName="bg-ignite-900/30"
          />
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none"></div>
        <DataTable
          data={dataNewsList?.data || []}
          columns={newsColumnDefs}
          loading={isLoadingNewsList}
        />
        <TablePagination
          meta={dataNewsList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    </div>
  );
}
