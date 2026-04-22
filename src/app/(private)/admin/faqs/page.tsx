'use client';

import DataTable from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import CInput from '@/components/atoms/input';
import { Search, Plus } from 'lucide-react';
import useFaqManagementContext from './hooks';
import CButton from '@/components/atoms/button';
import useGlobalContext from '../../hooks';
import FaqListSkeleton from './components/faqListSkeleton';
import FaqStatistics from './components/faqStatistics';

export default function FaqsPage() {
  const {
    dataFaqList,
    isLoadingFaqList,
    faqColumnDefs,
    search,
    setSearch,
    setPage,
    setLimit,
    router,
    setFaqMode,
  } = useFaqManagementContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile) return <FaqListSkeleton />;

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
            FAQ Management
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed mt-2">
            Manage frequently asked questions
          </p>
        </div>
        <CButton
          onClick={() => {
            setFaqMode('create');
            localStorage.removeItem('create-faq-form');
            router.push('/admin/faqs/create');
          }}
          startIcon={<Plus size={18} />}
        >
          Add FAQ
        </CButton>
      </div>

      <FaqStatistics />

      <div className="relative w-full flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10 pointer-events-none" />
        <div className="w-1/3">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search FAQs..."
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
          data={dataFaqList?.data || []}
          columns={faqColumnDefs}
          loading={isLoadingFaqList}
        />
        <TablePagination
          meta={dataFaqList?.meta}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    </div>
  );
}
