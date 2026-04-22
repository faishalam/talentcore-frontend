import { Skeleton } from '@mui/material';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function TalentListSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Skeleton variant="rectangular" width={80} height={2} sx={sx} />
          <Skeleton variant="text" width={200} height={44} sx={{ ...sx, mt: 1 }} />
          <Skeleton variant="text" width={160} height={20} sx={sx} />
        </div>
        <Skeleton variant="rectangular" width={160} height={40} sx={{ ...sx, borderRadius: 1 }} />
      </div>

      {/* Statistics cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-ignite-800 border border-ignite-700 p-5">
            <div className="flex items-center gap-3 mb-3">
              <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
              <Skeleton variant="text" width={80} height={14} sx={sx} />
            </div>
            <Skeleton variant="text" width={60} height={32} sx={sx} />
            <Skeleton variant="text" width={120} height={12} sx={{ ...sx, mt: 0.5 }} />
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="w-full flex flex-row gap-4">
        <div className="w-full">
          <Skeleton
            variant="rectangular"
            className="w-full"
            height={40}
            sx={{ ...sx, borderRadius: 1 }}
          />
        </div>
        <div className='w-1/2 flex flex-row gap-4'>
          <Skeleton
            variant="rectangular"
            className="w-full"
            height={40}
            sx={{ ...sx, borderRadius: 1 }}
          />
          <Skeleton
            variant="rectangular"
            className="w-full"
            height={40}
            sx={{ ...sx, borderRadius: 1 }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        {/* Table header */}
        <div className="flex gap-4 p-4 border-b border-ignite-700">
          {[40, 60, 100, 120, 80, 60, 80, 80, 80].map((w, i) => (
            <Skeleton key={i} variant="text" width={w} height={16} sx={sx} />
          ))}
        </div>
        {/* Table rows */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border-b border-ignite-700/50">
            <Skeleton variant="text" width={20} height={16} sx={sx} />
            <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
            <Skeleton variant="text" width={80} height={16} sx={sx} />
            <Skeleton variant="text" width={120} height={16} sx={sx} />
            <Skeleton variant="text" width={60} height={16} sx={sx} />
            <Skeleton variant="text" width={40} height={16} sx={sx} />
            <Skeleton variant="text" width={50} height={16} sx={sx} />
            <Skeleton variant="text" width={60} height={16} sx={sx} />
            <div className="flex gap-1">
              <Skeleton variant="circular" width={28} height={28} sx={sx} />
              <Skeleton variant="circular" width={28} height={28} sx={sx} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
