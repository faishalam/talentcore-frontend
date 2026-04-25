import { Skeleton } from '@mui/material';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function GalleryListSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Skeleton variant="rectangular" width={80} height={2} sx={sx} />
          <Skeleton variant="text" width={220} height={44} sx={{ ...sx, mt: 1 }} />
          <Skeleton variant="text" width={320} height={20} sx={sx} />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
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

      {/* Tab bar */}
      <div className="bg-ignite-800 border border-ignite-700 p-3 flex gap-3">
        <Skeleton variant="rectangular" width={120} height={32} sx={{ ...sx, borderRadius: 1 }} />
        <Skeleton variant="rectangular" width={120} height={32} sx={{ ...sx, borderRadius: 1 }} />
      </div>

      {/* Search + Add */}
      <div className="w-full flex flex-row gap-4 justify-between">
        <Skeleton variant="rectangular" width={280} height={40} sx={{ ...sx, borderRadius: 1 }} />
        <Skeleton variant="rectangular" width={150} height={40} sx={{ ...sx, borderRadius: 1 }} />
      </div>

      {/* Table */}
      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="flex gap-4 p-4 border-b border-ignite-700">
          {[60, 200, 280, 100, 110].map((w, i) => (
            <Skeleton key={i} variant="text" width={w} height={16} sx={sx} />
          ))}
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border-b border-ignite-700/50">
            <Skeleton variant="rectangular" width={48} height={32} sx={sx} />
            <Skeleton variant="text" width={200} height={16} sx={sx} />
            <Skeleton variant="text" width={280} height={16} sx={sx} />
            <Skeleton variant="text" width={100} height={16} sx={sx} />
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
