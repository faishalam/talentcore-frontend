import { Skeleton } from '@mui/material';

export default function TeamDetailSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex gap-5">
        <Skeleton
          variant="rectangular"
          width={44}
          height={44}
          sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
        />
        <div>
          <Skeleton
            variant="text"
            width={140}
            height={14}
            sx={{ bgcolor: 'rgba(255,255,255,0.05)', mb: 1 }}
          />
          <Skeleton
            variant="text"
            width={200}
            height={24}
            sx={{ bgcolor: 'rgba(255,255,255,0.05)', mb: 0.5 }}
          />
          <Skeleton
            variant="text"
            width={180}
            height={14}
            sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Form area */}
        <div className="col-span-3 space-y-4">
          {/* Section 1 */}
          <div className="bg-ignite-800 border border-ignite-700 p-6 space-y-4">
            <Skeleton
              variant="text"
              width={120}
              height={16}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={44}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={44}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
          </div>

          {/* Section 2 */}
          <div className="bg-ignite-800 border border-ignite-700 p-6 space-y-4">
            <Skeleton
              variant="text"
              width={100}
              height={16}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={100}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={44}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
          </div>

          {/* Section 3 */}
          <div className="bg-ignite-800 border border-ignite-700 p-6 space-y-4">
            <Skeleton
              variant="text"
              width={110}
              height={16}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            <Skeleton
              variant="rectangular"
              width={200}
              height={36}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Skeleton
              variant="rectangular"
              width={120}
              height={40}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            <Skeleton
              variant="rectangular"
              width={120}
              height={40}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-span-1 space-y-4">
          <div className="bg-ignite-800 border border-ignite-700 p-4 space-y-3">
            <Skeleton
              variant="text"
              width={100}
              height={14}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            {[1, 2, 3, 4].map((i) => (
              <Skeleton
                key={i}
                variant="rectangular"
                width="100%"
                height={48}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              />
            ))}
          </div>
          <div className="bg-ignite-800 border border-ignite-700 p-4 space-y-3">
            <Skeleton
              variant="text"
              width={60}
              height={14}
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
            />
            {[1, 2, 3].map((i) => (
              <Skeleton
                key={i}
                variant="text"
                width="90%"
                height={12}
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
