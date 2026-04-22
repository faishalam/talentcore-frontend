'use client';

import { Building2, CheckCircle2, Zap, Clock } from 'lucide-react';
import { Skeleton } from '@mui/material';
import useOfficeManagementContext from '../hooks';

type StatCardProps = {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
};

const StatCard = ({ label, value, description, icon }: StatCardProps) => (
  <div className="relative bg-ignite-800 border border-ignite-700 w-full p-5 overflow-hidden group hover:border-ignite-600 transition-colors">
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
      <Skeleton variant="text" width={80} height={14} sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
    </div>
    <Skeleton variant="text" width={60} height={32} sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
    <Skeleton
      variant="text"
      width={120}
      height={12}
      sx={{ bgcolor: 'rgba(255,255,255,0.05)', mt: 0.5 }}
    />
  </div>
);

export default function OfficeStatistics() {
  const { dataOfficeStatistics, isLoadingOfficeStatistics } = useOfficeManagementContext();

  if (isLoadingOfficeStatistics) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      <StatCard
        label="Total Office"
        description="Jumlah keseluruhan kantor"
        value={String(dataOfficeStatistics?.total ?? 0)}
        icon={<Building2 size={14} className="text-ignite-primary" />}
      />
      <StatCard
        label="Aktif"
        description="Offices currently operating"
        value={String(dataOfficeStatistics?.total_active ?? 0)}
        icon={<CheckCircle2 size={14} className="text-emerald-500" />}
      />
      <StatCard
        label="Head Office"
        description="Head office"
        value={String(dataOfficeStatistics?.total_head_office ?? 0)}
        icon={<Zap size={14} className="text-ignite-secondary" />}
      />
      <StatCard
        label="Future Plan"
        description="Rencana ekspansi kantor"
        value={String(dataOfficeStatistics?.total_future_plan ?? 0)}
        icon={<Clock size={14} className="text-ignite-accent" />}
      />
    </div>
  );
}
