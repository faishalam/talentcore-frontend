export default function NewsCardSkeleton() {
  return (
    <div className="bg-[#1C1C1C] border border-[#2A2A2A] overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-[#2A2A2A]"></div>
      <div className="p-5 space-y-3">
        <div className="h-3 bg-[#2A2A2A] rounded w-1/3"></div>
        <div className="h-4 bg-[#2A2A2A] rounded w-full"></div>
        <div className="h-4 bg-[#2A2A2A] rounded w-4/5"></div>
        <div className="h-3 bg-[#2A2A2A] rounded w-2/5 mt-4"></div>
      </div>
    </div>
  );
}
