'use client';

import React from 'react';
import Image from 'next/image';
import { Edit, Trash2, Plus, Search, Video as VideoIcon, ExternalLink } from 'lucide-react';
import { IconButton } from '@mui/material';
import DataTable, { TColumn } from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import I18nPreview from '@/components/molecules/i18n-preview';
import CInput from '@/components/atoms/input';
import CButton from '@/components/atoms/button';
import useGalleryPageContext from '../hooks';
import { TGalleryCms } from '@/services/gallery/types';
import { buildYoutubeThumbnailUrl } from '@/utils/youtube';

const VideoTab: React.FC = () => {
  const {
    router,
    dataVideoList,
    isLoadingVideoList,
    videoSearch,
    setVideoSearch,
    setVideoPage,
    setVideoLimit,
    confirmDelete,
  } = useGalleryPageContext();

  const columns: TColumn<TGalleryCms>[] = [
    {
      key: 'thumb',
      header: 'Preview',
      width: '110px',
      render: (row) => {
        const thumb = row.thumbnail_url || buildYoutubeThumbnailUrl(row.content_url);
        return thumb ? (
          <div className="relative w-20 h-12 bg-ignite-900 border border-ignite-700 overflow-hidden">
            <Image src={thumb} alt="" fill className="object-cover" unoptimized />
          </div>
        ) : (
          <div className="w-20 h-12 bg-ignite-900 border border-ignite-700 flex items-center justify-center text-slate-600">
            <VideoIcon size={18} />
          </div>
        );
      },
    },
    { key: 'title', header: 'Title', render: (row) => <I18nPreview value={row.title} /> },
    {
      key: 'url',
      header: 'YouTube URL',
      render: (row) => (
        <a
          href={row.content_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ignite-primary text-xs flex items-center gap-1 hover:underline truncate max-w-[280px]"
        >
          <span className="truncate">{row.content_url}</span>
          <ExternalLink size={12} className="flex-shrink-0" />
        </a>
      ),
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
            onClick={() => router.push(`/admin/gallery/video/${row.id}`)}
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
            placeholder="Search videos..."
            value={videoSearch}
            onChange={(e) => setVideoSearch(e.target.value)}
            showClearButton
            onClear={() => setVideoSearch('')}
          />
        </div>
        <div className="sm:ml-auto">
          <CButton
            startIcon={<Plus size={16} />}
            onClick={() => router.push('/admin/gallery/video/create')}
          >
            Add Video
          </CButton>
        </div>
      </div>

      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <DataTable
          data={dataVideoList?.data || []}
          columns={columns}
          loading={isLoadingVideoList}
        />
        <TablePagination
          meta={dataVideoList?.meta}
          onPageChange={setVideoPage}
          onLimitChange={setVideoLimit}
        />
      </div>
    </div>
  );
};

export default VideoTab;
