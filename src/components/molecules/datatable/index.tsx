'use client';
import React, { ReactNode } from 'react';
import Image from 'next/image';
import IconNoData from '@/assets/svg/icon-no-data.svg';
import { Loader2 } from 'lucide-react';

export type TColumn<T> = {
  key: string;
  header: string;
  width?: string;
  pinned?: 'left' | 'right';
  render?: (row: T, index: number) => ReactNode;
};

type DataTableProps<T> = {
  data: T[];
  columns: TColumn<T>[];
  loading?: boolean;
  rowKey?: keyof T | ((row: T, index: number) => string | number);
};

function DataTable<T>({ data, columns, loading = false, rowKey = 'id' as keyof T }: DataTableProps<T>) {
  const getRowKey = (row: T, index: number): string | number => {
    if (typeof rowKey === 'function') return rowKey(row, index);
    const val = row[rowKey as keyof T];
    return (val as string | number) ?? index;
  };

  // Calculate sticky offsets for pinned columns
  const getPinnedStyle = (
    col: TColumn<T>,
    colIndex: number,
  ): React.CSSProperties => {
    if (!col.pinned) return {};

    if (col.pinned === 'left') {
      let offset = 0;
      for (let i = 0; i < colIndex; i++) {
        if (columns[i].pinned === 'left') {
          offset += parseInt(columns[i].width ?? '100', 10);
        }
      }
      return { position: 'sticky', left: offset, zIndex: 1 };
    }

    if (col.pinned === 'right') {
      let offset = 0;
      for (let i = columns.length - 1; i > colIndex; i--) {
        if (columns[i].pinned === 'right') {
          offset += parseInt(columns[i].width ?? '100', 10);
        }
      }
      return { position: 'sticky', right: offset, zIndex: 1 };
    }

    return {};
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[300px]">
        <Loader2 size={32} className="animate-spin text-ignite-primary" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[300px] gap-3">
        <Image src={IconNoData} alt="no-data" width={120} height={120} />
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-ignite-700">
            {columns.map((col, colIdx) => (
              <th
                key={col.key}
                style={{
                  ...(col.width ? { width: col.width } : undefined),
                  ...getPinnedStyle(col, colIdx),
                }}
                className={`bg-ignite-900 px-4 py-3 text-[10px] font-black tracking-[0.2em] text-slate-300 whitespace-nowrap ${col.pinned ? ' after:absolute after:inset-y-0 after:right-0' : ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIdx) => (
            <tr
              key={getRowKey(row, rowIdx)}
              className="border-b border-ignite-700/60 hover:bg-ignite-primary/[0.03] transition-colors"
            >
              {columns.map((col, colIdx) => (
                <td
                  key={col.key}
                  style={getPinnedStyle(col, colIdx)}
                  className={`px-4 py-3 text-xs text-slate-300 whitespace-nowrap${col.pinned ? ' bg-ignite-800' : ''}`}
                >
                  {col.render
                    ? col.render(row, rowIdx)
                    : (String((row as Record<string, unknown>)[col.key] ?? '-'))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
