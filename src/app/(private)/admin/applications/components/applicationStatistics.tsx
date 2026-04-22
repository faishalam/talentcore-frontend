'use client';

import { FileText, Users, Briefcase } from 'lucide-react';
import { Skeleton } from '@mui/material';
import useApplicationManagementContext from '../hooks';

type StatCardProps = {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
};

const StatCard = ({ label, value, description, icon }: StatCardProps) => (
  <div className="relative bg-ignite-800 border border-ignite-700 p-5 overflow-hidden group hover:border-ignite-600 transition-colors">
    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/10" />
    <div className="flex items-center gap-3 mb-3">
      <div className="w-8 h-8 bg-ignite-900/50 border border-ignite-700 flex items-center justify-center clip-corner">
        {icon}
      </div>
      <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
        {label}
      </span>
    </div>
    <p className="text-2xl font-black text-white tracking-tight">{value}</p>
    <p className="text-slate-500 text-[10px] mt-1">{description}</p>
  </div>
);

const StatCardSkeleton = () => (
  <div className="relative bg-ignite-800 border border-ignite-700 p-5 overflow-hidden">
    <div className="flex items-center gap-3 mb-3">
      <Skeleton
        variant="rectangular"
        width={32}
        height={32}
        sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
      />
      <Skeleton
        variant="text"
        width={80}
        height={14}
        sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
      />
    </div>
    <Skeleton variant="text" width={60} height={32} sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
  </div>
);

export default function ApplicationStatistics() {
  const { dataApplicationStatistics, isLoadingDataApplicationStatistics } =
    useApplicationManagementContext();

  if (isLoadingDataApplicationStatistics) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      <StatCard
        label="Total Applications"
        description="Jumlah semua lamaran masuk"
        value={String(dataApplicationStatistics?.total ?? 0)}
        icon={<FileText size={14} className="text-ignite-primary" />}
      />
      <StatCard
        label="Talent"
        description="Talent position applications"
        value={String(dataApplicationStatistics?.total_talent ?? 0)}
        icon={<Users size={14} className="text-ignite-accent" />}
      />
      <StatCard
        label="Staff"
        description="Staff position applications"
        value={String(dataApplicationStatistics?.total_staff ?? 0)}
        icon={<Briefcase size={14} className="text-ignite-secondary" />}
      />
    </div>
  );
}
