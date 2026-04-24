import { Skeleton } from '@mui/material';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function FormSkeleton() {
  return (
    <div className="w-full flex flex-col gap-10">
      <div className="w-full flex gap-5">
        <Skeleton variant="rectangular" width={40} height={40} sx={sx} />
        <div>
          <Skeleton variant="text" width={120} height={14} sx={sx} />
          <Skeleton variant="text" width={200} height={28} sx={sx} />
          <Skeleton variant="text" width={260} height={18} sx={sx} />
        </div>
      </div>

      <div className="flex gap-6">
        <div className="w-full min-w-0 space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-ignite-800 border border-ignite-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Skeleton variant="rectangular" width={40} height={40} sx={sx} />
                <div>
                  <Skeleton variant="text" width={140} height={18} sx={sx} />
                  <Skeleton variant="text" width={220} height={14} sx={sx} />
                </div>
              </div>
              <Skeleton variant="rectangular" height={80} sx={{ ...sx, borderRadius: 1 }} />
            </div>
          ))}
        </div>
        <div className="hidden lg:block w-1/4 flex-shrink-0 space-y-4">
          <div className="bg-ignite-800 border border-ignite-700 p-4 space-y-3">
            <Skeleton variant="text" width={120} height={16} sx={sx} />
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} variant="rectangular" width="100%" height={52} sx={sx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
