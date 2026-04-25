'use client';

import { Images, Image as ImageIcon, Video } from 'lucide-react';
import { Skeleton } from '@mui/material';
import useGalleryPageContext from '../hooks';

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

export default function GalleryStatistics() {
  const { dataGalleryStatistics, isLoadingGalleryStatistics } = useGalleryPageContext();

  if (isLoadingGalleryStatistics) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
      <StatCard
        label="Total Items"
        description="All gallery items"
        value={String(dataGalleryStatistics?.total ?? 0)}
        icon={<Images size={14} className="text-ignite-primary" />}
      />
      <StatCard
        label="Total Images"
        description="Images uploaded to MinIO"
        value={String(dataGalleryStatistics?.total_images ?? 0)}
        icon={<ImageIcon size={14} className="text-emerald-500" />}
      />
      <StatCard
        label="Total Videos"
        description="YouTube videos embedded"
        value={String(dataGalleryStatistics?.total_videos ?? 0)}
        icon={<Video size={14} className="text-rose-500" />}
      />
    </div>
  );
}
