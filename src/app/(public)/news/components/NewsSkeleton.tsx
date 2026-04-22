export default function NewsCardSkeleton() {
  return (
    <div className="bg-ignite-800 border border-ignite-700 overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-ignite-700"></div>
      <div className="p-5 space-y-3">
        <div className="h-3 bg-ignite-700 rounded w-1/3"></div>
        <div className="h-4 bg-ignite-700 rounded w-full"></div>
        <div className="h-4 bg-ignite-700 rounded w-4/5"></div>
        <div className="h-3 bg-ignite-700 rounded w-2/5 mt-4"></div>
      </div>
    </div>
  );
}
