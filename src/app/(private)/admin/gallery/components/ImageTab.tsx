'use client';

import React from 'react';
import Image from 'next/image';
import { Edit, Trash2, Plus, Search, ImageOff } from 'lucide-react';
import { IconButton } from '@mui/material';
import DataTable, { TColumn } from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import I18nPreview from '@/components/molecules/i18n-preview';
import CInput from '@/components/atoms/input';
import CButton from '@/components/atoms/button';
import useGalleryPageContext from '../hooks';
import { TGalleryCms } from '@/services/gallery/types';

const ImageTab: React.FC = () => {
  const {
    router,
    dataImageList,
    isLoadingImageList,
    imageSearch,
    setImageSearch,
    setImagePage,
    setImageLimit,
    confirmDelete,
  } = useGalleryPageContext();

  const columns: TColumn<TGalleryCms>[] = [
    {
      key: 'thumb',
      header: 'Photo',
      width: '90px',
      render: (row) =>
        row.content_url ? (
          <div className="relative w-14 h-14 bg-ignite-900 border border-ignite-700 overflow-hidden">
            <Image src={row.content_url} alt="" fill className="object-cover" unoptimized />
          </div>
        ) : (
          <div className="w-14 h-14 bg-ignite-900 border border-ignite-700 flex items-center justify-center text-slate-600">
            <ImageOff size={18} />
          </div>
        ),
    },
    { key: 'title', header: 'Title', render: (row) => <I18nPreview value={row.title} /> },
    {
      key: 'description',
      header: 'Description',
      render: (row) => <I18nPreview value={row.description ?? undefined} />,
    },
    {
      key: 'created_at',
      header: 'Created',
      width: '160px',
      render: (row) => (
        <span className="text-slate-400 text-xs">
          {row.created_at ? new Date(row.created_at).toLocaleDateString() : '—'}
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
            onClick={() => router.push(`/admin/gallery/image/${row.id}`)}
          >
            <Edit size={14} />
          </IconButton>
          <IconButton size="small" color="error" title="Delete" onClick={() => confirmDelete(row)}>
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
            placeholder="Search images..."
            value={imageSearch}
            onChange={(e) => setImageSearch(e.target.value)}
            showClearButton
            onClear={() => setImageSearch('')}
          />
        </div>
        <div className="sm:ml-auto">
          <CButton
            startIcon={<Plus size={16} />}
            onClick={() => router.push('/admin/gallery/image/create')}
          >
            Add Image
          </CButton>
        </div>
      </div>

      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <DataTable
          data={dataImageList?.data || []}
          columns={columns}
          loading={isLoadingImageList}
        />
        <TablePagination
          meta={dataImageList?.meta}
          onPageChange={setImagePage}
          onLimitChange={setImageLimit}
        />
      </div>
    </div>
  );
};

export default ImageTab;
