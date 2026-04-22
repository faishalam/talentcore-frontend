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
      <div key={r} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
        <div>
          <Skeleton variant="text" width={80} height={14} sx={{ ...sx, mb: 0.5 }} />
          <Skeleton variant="rectangular" height={40} sx={{ ...sx, borderRadius: 1 }} />
        </div>
        <div>
          <Skeleton variant="text" width={80} height={14} sx={{ ...sx, mb: 0.5 }} />
          <Skeleton variant="rectangular" height={40} sx={{ ...sx, borderRadius: 1 }} />
        </div>
      </div>
    ))}
  </div>
);

export default function TalentDetailSkeleton() {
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
          {/* Identity Info */}
          <SectionSkeleton rows={1} />

          {/* Game Statistics */}
          <div className="bg-ignite-800 border border-ignite-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
              <div>
                <Skeleton variant="text" width={140} height={18} sx={sx} />
                <Skeleton variant="text" width={220} height={14} sx={{ ...sx, mt: 0.5 }} />
              </div>
            </div>
            {/* Stat preview cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-ignite-900/30 border border-ignite-700 p-3 text-center">
                  <Skeleton variant="text" width={40} height={14} sx={{ ...sx, mx: 'auto' }} />
                  <Skeleton variant="text" width={60} height={20} sx={{ ...sx, mx: 'auto', mt: 0.5 }} />
                </div>
              ))}
            </div>
            <SectionSkeleton rows={2} />
          </div>

          {/* Photo & Bio */}
          <div className="bg-ignite-800 border border-ignite-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
              <div>
                <Skeleton variant="text" width={120} height={18} sx={sx} />
                <Skeleton variant="text" width={200} height={14} sx={{ ...sx, mt: 0.5 }} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Skeleton variant="text" width={80} height={14} sx={{ ...sx, mb: 0.5 }} />
                <Skeleton variant="rectangular" height={40} sx={{ ...sx, borderRadius: 1 }} />
              </div>
              <div>
                <Skeleton variant="text" width={60} height={14} sx={{ ...sx, mb: 0.5 }} />
                <Skeleton variant="rectangular" height={100} sx={{ ...sx, borderRadius: 1 }} />
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-ignite-800 border border-ignite-700 p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Skeleton variant="rectangular" width={32} height={32} sx={sx} />
                <div>
                  <Skeleton variant="text" width={120} height={18} sx={sx} />
                  <Skeleton variant="text" width={260} height={14} sx={{ ...sx, mt: 0.5 }} />
                </div>
              </div>
              <Skeleton variant="rectangular" width={100} height={36} sx={{ ...sx, borderRadius: 1 }} />
            </div>
            <Skeleton variant="rectangular" height={60} sx={{ ...sx, borderRadius: 1 }} />
          </div>

          {/* Action bar */}
          <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
            <Skeleton variant="rectangular" width={80} height={40} sx={{ ...sx, borderRadius: 1 }} />
            <Skeleton variant="rectangular" width={140} height={40} sx={{ ...sx, borderRadius: 1 }} />
          </div>
        </div>

        {/* QuickTips sidebar */}
        <div className="hidden lg:flex flex-col gap-4 w-1/4 flex-shrink-0">
          <div className="bg-ignite-800 border border-ignite-700 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Skeleton variant="rectangular" width={16} height={16} sx={sx} />
              <Skeleton variant="text" width={80} height={14} sx={sx} />
            </div>
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-start gap-3 p-3 border border-ignite-700">
                  <Skeleton variant="rectangular" width={24} height={24} sx={sx} />
                  <div className="flex-1">
                    <Skeleton variant="text" width={100} height={13} sx={sx} />
                    <Skeleton variant="text" width={140} height={11} sx={{ ...sx, mt: 0.5 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-ignite-800 border border-ignite-700 p-5">
            <Skeleton variant="text" width={60} height={13} sx={{ ...sx, mb: 1 }} />
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} variant="text" width={'90%'} height={11} sx={sx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
