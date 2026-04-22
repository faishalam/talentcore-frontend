'use client';

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { TMeta } from '@/utils/response-type';

type PublicPaginationProps = {
  meta?: TMeta;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  className?: string;
};

const PublicPagination: React.FC<PublicPaginationProps> = ({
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

  const getPageNumbers = (): (number | 'ellipsis')[] => {
    const pages: (number | 'ellipsis')[] = [];
    if (total_pages <= 5) {
      for (let i = 1; i <= total_pages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('ellipsis');
      const start = Math.max(2, page - 1);
      const end = Math.min(total_pages - 1, page + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (page < total_pages - 2) pages.push('ellipsis');
      pages.push(total_pages);
    }
    return pages;
  };

  if (total <= 0) return null;

  return (
    <div
      className={`flex flex-col md:flex-row md:items-center justify-between gap-4 mt-16 ${className}`}
    >
      {/* Info */}
      <div className="text-ignite-gray-800 text-[10px] font-black uppercase tracking-widest">
        <span className="text-white">{startItem}</span>
        <span className="mx-1">—</span>
        <span className="text-white">{endItem}</span>
        <span className="mx-2">of</span>
        <span className="text-ignite-primary">{total}</span>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-2">
        {/* First */}
        <button
          onClick={() => handlePageChange(1)}
          disabled={!has_previous}
          className="p-2 bg-ignite-800 border border-ignite-700 text-ignite-gray-600 transition-all hover:border-ignite-primary/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed clip-corner"
          title="Halaman pertama"
        >
          <ChevronsLeft size={14} />
        </button>

        {/* Prev */}
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={!has_previous}
          className="p-2 bg-ignite-800 border border-ignite-700 text-ignite-gray-600 transition-all hover:border-ignite-primary/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed clip-corner"
          title="Halaman sebelumnya"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-1">
          {getPageNumbers().map((p, idx) =>
            p === 'ellipsis' ? (
              <span key={`ellipsis-${idx}`} className="px-2 text-ignite-gray-800 text-xs font-black">
                ···
              </span>
            ) : (
              <button
                key={p}
                onClick={() => handlePageChange(p as number)}
                className={`w-9 h-9 text-xs font-black clip-corner transition-all border ${
                  page === p
                    ? 'bg-ignite-primary border-ignite-primary text-white cursor-default'
                    : 'bg-ignite-800 border-ignite-700 text-ignite-gray-600 hover:border-ignite-primary/40 hover:text-white'
                }`}
              >
                {p}
              </button>
            ),
          )}
        </div>

        {/* Next */}
        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={!has_next}
          className="p-2 bg-ignite-800 border border-ignite-700 text-ignite-gray-600 transition-all hover:border-ignite-primary/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed clip-corner"
          title="Halaman selanjutnya"
        >
          <ChevronRight size={14} />
        </button>

        {/* Last */}
        <button
          onClick={() => handlePageChange(total_pages)}
          disabled={!has_next}
          className="p-2 bg-ignite-800 border border-ignite-700 text-ignite-gray-600 transition-all hover:border-ignite-primary/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed clip-corner"
          title="Halaman terakhir"
        >
          <ChevronsRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default PublicPagination;
