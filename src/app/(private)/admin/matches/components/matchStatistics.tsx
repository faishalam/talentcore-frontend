'use client';

import { Swords, Clock, Radio, Trophy } from 'lucide-react';
import { Skeleton } from '@mui/material';
import useMatchManagementContext from '../hooks';

type StatCardProps = {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
};

const StatCard = ({ label, value, description, icon }: StatCardProps) => (
  <div className="relative bg-ignite-800 border w-full border-ignite-700 p-5 overflow-hidden group hover:border-ignite-600 transition-colors">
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
  </div>
);

export default function MatchStatistics() {
  const { dataMatchStatistics, isLoadingMatchStatistics } = useMatchManagementContext();

  if (isLoadingMatchStatistics) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        label="Total Matches"
        description="Jumlah total pertandingan"
        value={String(dataMatchStatistics?.total_matches ?? 0)}
        icon={<Swords size={14} className="text-ignite-primary" />}
      />
      <StatCard
        label="Upcoming"
        description="Upcoming matches"
        value={String(dataMatchStatistics?.upcoming ?? 0)}
        icon={<Clock size={14} className="text-yellow-400" />}
      />
      <StatCard
        label="Live"
        description="Matches in progress"
        value={String(dataMatchStatistics?.live ?? 0)}
        icon={<Radio size={14} className="text-red-400" />}
      />
      <StatCard
        label="Past"
        description="Completed matches"
        value={String(dataMatchStatistics?.past ?? 0)}
        icon={<Trophy size={14} className="text-green-400" />}
      />
    </div>
  );
}
