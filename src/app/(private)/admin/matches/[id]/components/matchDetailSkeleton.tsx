import { Skeleton } from '@mui/material';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function MatchDetailSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex gap-5">
        <Skeleton variant="rectangular" width={44} height={44} sx={sx} />
        <div>
          <Skeleton variant="text" width={140} height={14} sx={{ ...sx, mb: 1 }} />
          <Skeleton variant="text" width={200} height={24} sx={{ ...sx, mb: 0.5 }} />
          <Skeleton variant="text" width={180} height={14} sx={sx} />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Form area */}
        <div className="col-span-3 space-y-4">
          {/* Status Flow */}
          <div className="bg-ignite-800 border border-ignite-700 p-6 space-y-4">
            <div className="flex items-center gap-4">
              <Skeleton variant="rectangular" width={40} height={40} sx={sx} />
              <div>
                <Skeleton variant="text" width={160} height={16} sx={sx} />
                <Skeleton variant="text" width={120} height={12} sx={{ ...sx, mt: 0.5 }} />
              </div>
            </div>
            <div className="flex gap-3">
              <Skeleton variant="rectangular" width={80} height={32} sx={sx} />
              <Skeleton variant="rectangular" width={80} height={32} sx={sx} />
              <Skeleton variant="rectangular" width={80} height={32} sx={sx} />
            </div>
          </div>

          {/* Match Info */}
          <div className="bg-ignite-800 border border-ignite-700 p-6 space-y-4">
            <Skeleton variant="text" width={140} height={16} sx={sx} />
            <div className="grid grid-cols-2 gap-6">
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
            </div>
          </div>

          {/* Team & Game */}
          <div className="bg-ignite-800 border border-ignite-700 p-6 space-y-4">
            <Skeleton variant="text" width={100} height={16} sx={sx} />
            <div className="grid grid-cols-2 gap-6">
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
            </div>
          </div>

          {/* Score */}
          <div className="bg-ignite-800 border border-ignite-700 p-6 space-y-4">
            <Skeleton variant="text" width={60} height={16} sx={sx} />
            <div className="grid grid-cols-2 gap-6">
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
              <Skeleton variant="rectangular" width="100%" height={44} sx={sx} />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <Skeleton variant="rectangular" width={120} height={40} sx={sx} />
            <Skeleton variant="rectangular" width={120} height={40} sx={sx} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-span-1 space-y-4">
          <div className="bg-ignite-800 border border-ignite-700 p-4 space-y-3">
            <Skeleton variant="text" width={100} height={14} sx={sx} />
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} variant="rectangular" width="100%" height={48} sx={sx} />
            ))}
          </div>
          <div className="bg-ignite-800 border border-ignite-700 p-4 space-y-3">
            <Skeleton variant="text" width={60} height={14} sx={sx} />
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} variant="text" width="90%" height={12} sx={sx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
