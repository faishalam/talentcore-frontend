'use client';

import React from 'react';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import { IconButton } from '@mui/material';
import DataTable, { TColumn } from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import I18nPreview from '@/components/molecules/i18n-preview';
import CInput from '@/components/atoms/input';
import CButton from '@/components/atoms/button';
import useLandingHeadlinesContext from '../hooks';
import { TLandingAdvantageCms } from '@/services/landing-cms/types';

const AdvantageTab: React.FC = () => {
  const {
    router,
    dataAdvantageList,
    isLoadingAdvantageList,
    advantageSearch,
    setAdvantageSearch,
    setAdvantagePage,
    setAdvantageLimit,
    confirmDeleteAdvantage,
  } = useLandingHeadlinesContext();

  const columns: TColumn<TLandingAdvantageCms>[] = [
    {
      key: 'title',
      header: 'Title',
      render: (row) => <I18nPreview value={row.title} />,
    },
    {
      key: 'items',
      header: 'Items',
      width: '80px',
      render: (row) => <span className="text-white font-bold">{row.items?.length ?? 0}</span>,
    },
    {
      key: 'updated_at',
      header: 'Updated',
      width: '160px',
      render: (row) => (
        <span className="text-slate-400 text-xs">
          {row.updated_at ? new Date(row.updated_at).toLocaleDateString() : '—'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      pinned: 'right',
      width: '110px',
      render: (row) => (
        <div className="flex items-center gap-1">
          <IconButton
            size="small"
            color="secondary"
            title="Edit"
            onClick={() => router.push(`/admin/landing-headlines/advantage/${row.id}`)}
          >
            <Edit size={14} />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            title="Delete"
            onClick={() => confirmDeleteAdvantage(row)}
          >
            <Trash2 size={14} />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* <div className="relative w-full flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4 border border-ignite-700">
        <div className="w-full sm:w-1/3">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search advantages..."
            value={advantageSearch}
            onChange={(e) => setAdvantageSearch(e.target.value)}
            showClearButton
            onClear={() => setAdvantageSearch('')}
          />
        </div>
        <div className="sm:ml-auto">
          <CButton
            startIcon={<Plus size={16} />}
            onClick={() => router.push('/admin/landing-headlines/advantage/create')}
          >
            Add Section
          </CButton>
        </div>
      </div> */}

      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <DataTable
          data={dataAdvantageList?.data || []}
          columns={columns}
          loading={isLoadingAdvantageList}
        />
        <TablePagination
          meta={dataAdvantageList?.meta}
          onPageChange={setAdvantagePage}
          onLimitChange={setAdvantageLimit}
        />
      </div>

      <p className="text-[10px] text-slate-500 italic px-1">
        Items inside each advantage section can be managed when editing the section.
      </p>
    </div>
  );
};

export default AdvantageTab;
