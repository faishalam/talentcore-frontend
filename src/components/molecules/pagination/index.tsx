'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export type TMeta = {
  has_next: boolean;
  has_previous: boolean;
  limit: number;
  page: number;
  total: number;
  total_pages: number;
};

type TablePaginationProps = {
  /** Informasi meta dari response API */
  meta?: TMeta;
  /** Trigger untuk mengganti halaman */
  onPageChange: (page: number) => void;
  /** Trigger untuk mengganti limit */
  onLimitChange: (limit: number) => void;
  /** Opsi limit yang tersedia */
  limitOptions?: number[];
  /** Kustomisasi tampilan tambahan */
  className?: string;
};

const TablePagination: React.FC<TablePaginationProps> = ({
  meta,
  onPageChange,
  className = '',
}) => {
  if (!meta) return null;

  const { has_next, has_previous, limit, page, total, total_pages } = meta;

  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= total_pages) {
      onPageChange(newPage);
    }
  };

  return (
    <div
      className={`flex flex-col md:flex-row md:items-center justify-between px-4 py-3 bg-ignite-800 border-t border-ignite-700 gap-3 ${className}`}
    >
      {/* Info & Limit */}
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="text-xs text-ignite-gray-400 tracking-wide">
          Menampilkan <span className="font-bold text-white">{startItem}</span>–
          <span className="font-bold text-white">{endItem}</span> dari{' '}
          <span className="font-bold text-white">{total}</span> data
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => handlePageChange(1)}
          disabled={!has_previous}
          className="p-1.5 text-ignite-gray-600 hover:text-ignite-primary hover:bg-ignite-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          title="Halaman pertama"
        >
          <ChevronsLeft size={16} />
        </button>

        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={!has_previous}
          className="p-1.5 text-ignite-gray-600 hover:text-ignite-primary hover:bg-ignite-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          title="Halaman sebelumnya"
        >
          <ChevronLeft size={16} />
        </button>

        <span className="px-3 py-1 text-xs text-ignite-gray-400">
          <span className="font-bold text-white">{page}</span> dari{' '}
          <span className="font-bold text-white">{total_pages}</span>
        </span>

        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={!has_next}
          className="p-1.5 text-ignite-gray-600 hover:text-ignite-primary hover:bg-ignite-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          title="Halaman selanjutnya"
        >
          <ChevronRight size={16} />
        </button>

        <button
          onClick={() => handlePageChange(total_pages)}
          disabled={!has_next}
          className="p-1.5 text-ignite-gray-600 hover:text-ignite-primary hover:bg-ignite-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          title="Halaman terakhir"
        >
          <ChevronsRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default TablePagination;
