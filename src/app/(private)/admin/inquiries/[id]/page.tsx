'use client';

import { ArrowLeft, Mail, User, Calendar, Trash2, MessageSquare } from 'lucide-react';
import { Skeleton } from '@mui/material';
import useInquiryDetailContext from './hooks';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

const InfoRow = ({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value?: React.ReactNode;
}) => (
  <div className="space-y-1">
    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
      {icon} {label}
    </p>
    <div className="text-white font-bold text-sm break-words">{value || '-'}</div>
  </div>
);

export default function Page() {
  const {
    dataInquiriesById,
    isLoadingDataInquiriesById,
    router,
    onDelete,
    isLoadingDeleteInquiry,
  } = useInquiryDetailContext();

  if (isLoadingDataInquiriesById) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton variant="rectangular" width={36} height={36} sx={sx} />
          <div>
            <Skeleton variant="rectangular" width={60} height={2} sx={sx} />
            <Skeleton variant="text" width={240} height={44} sx={{ ...sx, mt: 1 }} />
            <Skeleton variant="text" width={200} height={20} sx={sx} />
          </div>
        </div>
        <div className="bg-ignite-800 border border-ignite-700 p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton variant="text" width={100} height={14} sx={sx} />
              <Skeleton variant="text" width={180} height={20} sx={sx} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const data = dataInquiriesById;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/admin/inquiries')}
            className="p-2 text-slate-400 hover:text-white hover:bg-ignite-800 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-6 h-[2px] bg-ignite-secondary"></div>
              <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">
                Detail
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter">
              Message Detail
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed mt-2">
              Message from {data?.name ?? ''}
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={isLoadingDeleteInquiry}
          onClick={onDelete}
          className="inline-flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-red-400 border border-red-500/30 hover:bg-red-500/10 hover:text-red-300 transition-colors disabled:opacity-50"
        >
          <Trash2 size={14} />
          Delete Message
        </button>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-8 space-y-6">
        <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10"></div>
        <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10"></div>

        <div className="flex items-center gap-3 pb-4 border-b border-ignite-700">
          <span
            className={`inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
              data?.is_read
                ? 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                : 'bg-ignite-primary/10 text-ignite-primary border border-ignite-primary/20'
            }`}
          >
            {data?.is_read ? 'Read' : 'Unread'}
          </span>
          <span className="text-slate-400 text-xs flex items-center gap-1">
            <Calendar size={12} />
            {data?.created_at ? new Date(data.created_at).toLocaleString('id-ID') : '-'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoRow icon={<User size={12} />} label="Nama" value={data?.name} />
          <InfoRow icon={<Mail size={12} />} label="Email" value={data?.email} />
        </div>

        <div className="space-y-2 pt-4 border-t border-ignite-700">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
            <MessageSquare size={12} /> Message
          </p>
          <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
            {data?.message ?? '-'}
          </p>
        </div>
      </div>
    </div>
  );
}
