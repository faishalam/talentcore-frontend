import { Skeleton } from '@mui/material';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function OfficeListSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Skeleton variant="rectangular" width={80} height={2} sx={sx} />
          <Skeleton variant="text" width={280} height={44} sx={{ ...sx, mt: 1 }} />
          <Skeleton variant="text" width={240} height={20} sx={sx} />
        </div>
        <Skeleton variant="rectangular" width={170} height={40} sx={{ ...sx, borderRadius: 1 }} />
      </div>

      <div className="w-full flex flex-row gap-4">
        <div className="w-1/3">
          <Skeleton
            variant="rectangular"
            className="w-full"
            height={40}
            sx={{ ...sx, borderRadius: 1 }}
          />
        </div>
      </div>

      <div className="bg-ignite-800 border border-ignite-700 overflow-hidden">
        <div className="flex gap-4 p-4 border-b border-ignite-700">
          {[40, 200, 100, 260, 60, 100, 110].map((w, i) => (
            <Skeleton key={i} variant="text" width={w} height={16} sx={sx} />
          ))}
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border-b border-ignite-700/50">
            <Skeleton variant="text" width={20} height={16} sx={sx} />
            <Skeleton variant="text" width={200} height={16} sx={sx} />
            <Skeleton variant="text" width={100} height={16} sx={sx} />
            <Skeleton variant="text" width={260} height={16} sx={sx} />
            <Skeleton variant="text" width={50} height={16} sx={sx} />
            <Skeleton variant="rectangular" width={90} height={24} sx={sx} />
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
