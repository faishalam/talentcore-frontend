'use client';

import { Newspaper, FileText, BookOpen } from 'lucide-react';
import { Skeleton } from '@mui/material';
import useNewsManagementContext from '../hooks';

type StatCardProps = {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  accent?: string;
};

const StatCard = ({ label, value, description, icon, accent = 'border-ignite-primary/10' }: StatCardProps) => (
  <div className="relative bg-ignite-800 border border-ignite-700 p-5 overflow-hidden group hover:border-ignite-600 transition-colors">
    <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 ${accent}`} />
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
      <Skeleton variant="rectangular" width={32} height={32} sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
      <Skeleton variant="text" width={80} height={14} sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
    </div>
    <Skeleton variant="text" width={60} height={32} sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
    <Skeleton variant="text" width={120} height={12} sx={{ bgcolor: 'rgba(255,255,255,0.05)', mt: 0.5 }} />
  </div>
);

export default function NewsStatistics() {
  const { dataNewsStatistics, isLoadingNewsStatistics } = useNewsManagementContext();

  if (isLoadingNewsStatistics) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard
        label="Total Konten"
        description="Jumlah total berita dan program"
        value={String(dataNewsStatistics?.total ?? 0)}
        icon={<Newspaper size={14} className="text-ignite-primary" />}
        accent="border-ignite-primary/10"
      />
      <StatCard
        label="Total News"
        description="Jumlah artikel bertipe news"
        value={String(dataNewsStatistics?.total_news ?? 0)}
        icon={<FileText size={14} className="text-ignite-accent" />}
        accent="border-ignite-accent/10"
      />
      <StatCard
        label="Total Program"
        description="Jumlah artikel bertipe program"
        value={String(dataNewsStatistics?.total_program ?? 0)}
        icon={<BookOpen size={14} className="text-ignite-secondary" />}
        accent="border-ignite-secondary/10"
      />
    </div>
  );
}
