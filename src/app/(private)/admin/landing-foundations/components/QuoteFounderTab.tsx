'use client';

import React from 'react';
import Image from 'next/image';
import { Edit, Trash2, Plus, Search, Quote, ImageOff, User } from 'lucide-react';
import { IconButton } from '@mui/material';
import DataTable, { TColumn } from '@/components/molecules/datatable';
import TablePagination from '@/components/molecules/pagination';
import I18nPreview from '@/components/molecules/i18n-preview';
import CInput from '@/components/atoms/input';
import CButton from '@/components/atoms/button';
import useLandingFoundationsContext from '../hooks';
import { TLandingQuoteFounderCms } from '@/services/landing-cms/types';

const QuoteFounderTab: React.FC = () => {
  const {
    router,
    dataQuoteList,
    isLoadingQuoteList,
    quoteSearch,
    setQuoteSearch,
    setQuotePage,
    setQuoteLimit,
    confirmDeleteQuote,
  } = useLandingFoundationsContext();

  const columns: TColumn<TLandingQuoteFounderCms>[] = [
    {
      key: 'photo',
      header: 'Photo',
      width: '90px',
      render: (row) =>
        row.photo_url ? (
          <div className="relative w-14 h-14 bg-ignite-900 border border-ignite-700 overflow-hidden">
            <Image src={row.photo_url} alt="" fill className="object-cover" unoptimized />
          </div>
        ) : (
          <div className="w-14 h-14 bg-ignite-900 border border-ignite-700 flex items-center justify-center text-slate-600">
            <ImageOff size={18} />
          </div>
        ),
    },
    {
      key: 'founder_name',
      header: 'Founder',
      render: (row) => (
        <div className="flex items-center gap-2">
          <User size={12} className="text-ignite-primary" />
          <I18nPreview value={row.founder_name} />
        </div>
      ),
    },
    {
      key: 'quote',
      header: 'Quote',
      render: (row) => (
        <div className="flex items-start gap-2">
          <Quote size={14} className="text-ignite-secondary mt-1 flex-shrink-0" />
          <I18nPreview value={row.quote} />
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
            onClick={() => router.push(`/admin/landing-foundations/quote/${row.id}`)}
          >
            <Edit size={14} />
          </IconButton>
          {/* <IconButton
            size="small"
            color="error"
            title="Delete"
            onClick={() => confirmDeleteQuote(row)}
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
            placeholder="Search quotes..."
            value={quoteSearch}
            onChange={(e) => setQuoteSearch(e.target.value)}
            showClearButton
            onClear={() => setQuoteSearch('')}
          />
        </div>
        <div className="sm:ml-auto">
          <CButton
            startIcon={<Plus size={16} />}
            onClick={() => router.push('/admin/landing-foundations/quote/create')}
          >
            Add Quote
          </CButton>
        </div>
      </div> */}

      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <DataTable
          data={dataQuoteList?.data || []}
          columns={columns}
          loading={isLoadingQuoteList}
        />
        <TablePagination
          meta={dataQuoteList?.meta}
          onPageChange={setQuotePage}
          onLimitChange={setQuoteLimit}
        />
      </div>
    </div>
  );
};

export default QuoteFounderTab;
