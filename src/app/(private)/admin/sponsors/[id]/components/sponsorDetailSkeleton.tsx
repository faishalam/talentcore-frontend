import { Skeleton } from '@mui/material';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

const SectionSkeleton = ({ rows = 2 }: { rows?: number }) => (
  <div className="bg-ignite-800 border border-ignite-700 p-8">
    <div className="flex items-center gap-3 mb-6">
      <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
      <div>
        <Skeleton variant="text" width={140} height={18} sx={sx} />
        <Skeleton variant="text" width={220} height={14} sx={{ ...sx, mt: 0.5 }} />
      </div>
    </div>
    {Array.from({ length: rows }).map((_, r) => (
      <div key={r} className="mb-4">
        <Skeleton variant="text" width={80} height={14} sx={{ ...sx, mb: 0.5 }} />
        <Skeleton variant="rectangular" height={40} sx={{ ...sx, borderRadius: 1 }} />
      </div>
    ))}
  </div>
);

export default function SponsorDetailSkeleton() {
  return (
    <div className="w-full flex flex-col gap-10">
      {/* Header */}
      <div className="w-full flex gap-5">
        <Skeleton variant="rectangular" width={40} height={40} sx={sx} />
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Skeleton variant="rectangular" width={32} height={2} sx={sx} />
            <Skeleton variant="text" width={120} height={14} sx={sx} />
          </div>
          <Skeleton variant="text" width={180} height={28} sx={sx} />
          <Skeleton variant="text" width={240} height={18} sx={{ ...sx, mt: 0.5 }} />
        </div>
      </div>

      {/* Form sections */}
      <div className="flex gap-6">
        <div className="w-full min-w-0 space-y-6">
          {/* Sponsor Info */}
          <SectionSkeleton rows={3} />

          {/* Preview */}
          <div className="bg-ignite-800 border border-ignite-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
              <div>
                <Skeleton variant="text" width={80} height={18} sx={sx} />
                <Skeleton variant="text" width={180} height={14} sx={{ ...sx, mt: 0.5 }} />
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 p-6">
              <Skeleton variant="rectangular" width={96} height={96} sx={sx} />
              <Skeleton variant="text" width={120} height={20} sx={sx} />
              <Skeleton variant="text" width={100} height={14} sx={sx} />
            </div>
          </div>
        </div>

        {/* QuickTips */}
        <div className="hidden lg:block w-1/4 flex-shrink-0 space-y-4">
          <div className="bg-ignite-800 border border-ignite-700 p-4 space-y-3">
            <Skeleton variant="text" width={120} height={16} sx={sx} />
            {[...Array(4)].map((_, i) => (
              <Skeleton
                key={i}
                variant="rectangular"
                width="100%"
                height={52}
                sx={sx}
              />
            ))}
          </div>
          <div className="bg-ignite-800 border border-ignite-700 p-4 space-y-3">
            <Skeleton variant="text" width={60} height={16} sx={sx} />
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} variant="text" width="100%" height={14} sx={sx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
