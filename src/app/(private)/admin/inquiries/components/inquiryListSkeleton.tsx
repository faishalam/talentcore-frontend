import { Skeleton } from '@mui/material';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function InquiryListSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Skeleton variant="rectangular" width={80} height={2} sx={sx} />
          <Skeleton variant="text" width={240} height={44} sx={{ ...sx, mt: 1 }} />
          <Skeleton variant="text" width={200} height={20} sx={sx} />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="relative bg-ignite-800 border border-ignite-700 p-5 overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-3">
              <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
              <Skeleton variant="text" width={80} height={14} sx={sx} />
            </div>
            <Skeleton variant="text" width={60} height={32} sx={sx} />
          </div>
        ))}
      </div>

      {/* Search + filters */}
      <div className="w-full flex flex-row gap-4">
        <Skeleton
          variant="rectangular"
          className="w-full"
          height={40}
          sx={{ ...sx, borderRadius: 1 }}
        />
        <div className="flex gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              width={100}
              height={36}
              sx={{ ...sx, borderRadius: 1 }}
            />
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="flex gap-4 p-4 border-b border-ignite-700">
          {[40, 100, 140, 220, 80, 90, 100].map((w, i) => (
            <Skeleton key={i} variant="text" width={w} height={16} sx={sx} />
          ))}
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border-b border-ignite-700/50">
            <Skeleton variant="text" width={20} height={16} sx={sx} />
            <Skeleton variant="text" width={100} height={16} sx={sx} />
            <Skeleton variant="text" width={140} height={16} sx={sx} />
            <Skeleton variant="text" width={220} height={16} sx={sx} />
            <Skeleton variant="text" width={80} height={16} sx={sx} />
            <Skeleton variant="text" width={90} height={16} sx={sx} />
            <div className="flex gap-1">
              <Skeleton variant="circular" width={28} height={28} sx={sx} />
              <Skeleton variant="circular" width={28} height={28} sx={sx} />
              <Skeleton variant="circular" width={28} height={28} sx={sx} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
