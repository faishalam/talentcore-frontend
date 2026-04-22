'use client';

import {
  ArrowLeft,
  Mail,
  User,
  Gamepad2,
  Calendar,
  Phone,
  FileText,
  Award,
  Briefcase,
  Trash2,
} from 'lucide-react';
import { Skeleton } from '@mui/material';
import useApplicationDetailContext from './hooks';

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
    dataApplicationById,
    isLoadingDataApplicationById,
    router,
    onDelete,
    isLoadingDeleteApplication,
  } = useApplicationDetailContext();

  if (isLoadingDataApplicationById) {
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
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton variant="text" width={100} height={14} sx={sx} />
              <Skeleton variant="text" width={180} height={20} sx={sx} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const data = dataApplicationById;
  const isTalent = data?.type === 'talent';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/admin/applications')}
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
              Application Detail
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed mt-2">
              Informasi lengkap aplikasi {data?.fullname ?? ''}
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={isLoadingDeleteApplication}
          onClick={onDelete}
          className="inline-flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-red-400 border border-red-500/30 hover:bg-red-500/10 hover:text-red-300 transition-colors disabled:opacity-50"
        >
          <Trash2 size={14} />
          Delete Application
        </button>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-8 space-y-6">
        <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10"></div>
        <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10"></div>

        <div className="flex items-center gap-3 pb-4 border-b border-ignite-700">
          <span
            className={`inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
              isTalent
                ? 'bg-ignite-primary/10 text-ignite-primary border border-ignite-primary/20'
                : 'bg-ignite-secondary/10 text-ignite-secondary border border-ignite-secondary/20'
            }`}
          >
            {data?.type ?? '-'}
          </span>
          <span className="text-slate-400 text-xs flex items-center gap-1">
            <Calendar size={12} />
            {data?.created_at ? new Date(data.created_at).toLocaleString('id-ID') : '-'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoRow icon={<User size={12} />} label="Nama Lengkap" value={data?.fullname} />
          <InfoRow icon={<Mail size={12} />} label="Email" value={data?.email} />
          <InfoRow icon={<Phone size={12} />} label="Phone" value={data?.phone} />

          {isTalent && (
            <>
              <InfoRow icon={<Gamepad2 size={12} />} label="IGN" value={data?.ign} />
              <InfoRow
                icon={<Award size={12} />}
                label="Game"
                value={data?.game?.name ?? data?.game_id}
              />
              <InfoRow
                icon={<Briefcase size={12} />}
                label="Role"
                value={data?.role?.name ?? data?.role_id}
              />
              <InfoRow label="Rank" value={data?.rank} />
            </>
          )}

          {!isTalent && data?.cv_url && (
            <InfoRow
              icon={<FileText size={12} />}
              label="CV"
              value={
                <a
                  href={data.cv_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ignite-primary underline hover:text-ignite-primary/80 break-all"
                >
                  {data.cv_url}
                </a>
              }
            />
          )}
        </div>

        {data?.experience && (
          <div className="space-y-2 pt-4 border-t border-ignite-700">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Pengalaman
            </p>
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
              {data.experience}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
