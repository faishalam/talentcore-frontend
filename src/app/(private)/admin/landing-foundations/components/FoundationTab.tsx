'use client';

import React from 'react';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import { IconButton } from '@mui/material';
import DataTable, { TColumn } from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import I18nPreview from '@/components/molecules/i18n-preview';
import useLandingFoundationsContext from '../hooks';
import { TLandingFoundationCms } from '@/services/landing-cms/types';

const FoundationTab: React.FC = () => {
  const {
    router,
    dataFoundationList,
    isLoadingFoundationList,
    setFoundationPage,
    setFoundationLimit,
  } = useLandingFoundationsContext();

  const columns: TColumn<TLandingFoundationCms>[] = [
    {
      key: 'photo_url',
      header: 'Photo',
      width: '120px',
      render: (row) =>
        row.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={row.photo_url}
            alt="banner"
            className="w-24 h-14 object-cover clip-corner border border-ignite-700"
          />
        ) : (
          <div className="w-24 h-14 bg-ignite-900/40 border border-dashed border-ignite-700 flex items-center justify-center">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest">No photo</span>
          </div>
        ),
    },
    {
      key: 'vision',
      header: 'Vision',
      width: '320px',
      render: (row) => (
        <div className="max-w-[300px]">
          <I18nPreview value={row.vision} className="[&>span]:line-clamp-2" />
        </div>
      ),
    },
    {
      key: 'mission',
      header: 'Mission',
      width: '320px',
      render: (row) => (
        <div className="max-w-[300px]">
          <I18nPreview value={row.mission} className="[&>span]:line-clamp-2" />
        </div>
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
            onClick={() => router.push(`/admin/landing-foundations/foundation/${row.id}`)}
          >
            <Edit size={14} />
          </IconButton>
          {/* <IconButton
            size="small"
            color="error"
            title="Delete"
            onClick={() => confirmDeleteFoundation(row)}
          >
            <Trash2 size={14} />
          </IconButton> */}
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
      </div> */}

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
