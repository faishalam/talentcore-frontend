'use client';

import React from 'react';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import { IconButton } from '@mui/material';
import DataTable, { TColumn } from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import I18nPreview from '@/components/molecules/i18n-preview';
import CInput from '@/components/atoms/input';
import CButton from '@/components/atoms/button';
import useLandingFoundationsContext from '../hooks';
import { TLandingFoundationCms } from '@/services/landing-cms/types';

const FoundationTab: React.FC = () => {
  const {
    router,
    dataFoundationList,
    isLoadingFoundationList,
    foundationSearch,
    setFoundationSearch,
    setFoundationPage,
    setFoundationLimit,
    confirmDeleteFoundation,
  } = useLandingFoundationsContext();

  const columns: TColumn<TLandingFoundationCms>[] = [
    { key: 'title', header: 'Title', render: (row) => <I18nPreview value={row.title} /> },
    {
      key: 'highlight',
      header: 'Highlight',
      render: (row) => <I18nPreview value={row.title_highlight} />,
    },
    { key: 'vision', header: 'Vision', render: (row) => <I18nPreview value={row.vision} /> },
    { key: 'mission', header: 'Mission', render: (row) => <I18nPreview value={row.mission} /> },
    {
      key: 'core_values',
      header: 'Values',
      width: '80px',
      render: (row) => <span className="text-white font-bold">{row.core_values?.length ?? 0}</span>,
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
            onClick={() => router.push(`/admin/landing-foundations/foundation/${row.id}`)}
          >
            <Edit size={14} />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            title="Delete"
            onClick={() => confirmDeleteFoundation(row)}
          >
            <Trash2 size={14} />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="relative w-full flex flex-col sm:flex-row gap-4 bg-ignite-800 p-4 border border-ignite-700">
        <div className="w-full sm:w-1/3">
          <CInput
            inputClassName="bg-ignite-900/30"
            icon={<Search size={16} />}
            placeholder="Search foundations..."
            value={foundationSearch}
            onChange={(e) => setFoundationSearch(e.target.value)}
            showClearButton
            onClear={() => setFoundationSearch('')}
          />
        </div>
        <div className="sm:ml-auto">
          <CButton
            startIcon={<Plus size={16} />}
            onClick={() => router.push('/admin/landing-foundations/foundation/create')}
          >
            Add Foundation
          </CButton>
        </div>
      </div>

      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <DataTable
          data={dataFoundationList?.data || []}
          columns={columns}
          loading={isLoadingFoundationList}
        />
        <TablePagination
          meta={dataFoundationList?.meta}
          onPageChange={setFoundationPage}
          onLimitChange={setFoundationLimit}
        />
      </div>

      <p className="text-[10px] text-slate-500 italic px-1">
        Core values inside each foundation can be managed when editing the foundation.
      </p>
    </div>
  );
};

export default FoundationTab;
