export default function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="w-full">
      <div className="absolute w-full inset-0 bg-gradient-to-br from-ignite-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="relative w-full text-center p-5 bg-ignite-800 border border-ignite-700 clip-corner hover:border-ignite-accent/30 transition-all">
        <div className="text-2xl md:text-3xl font-black text-white mb-1 tracking-tight">
          {value}
        </div>
        <div className="text-ignite-primary text-[10px] uppercase tracking-[0.2em] font-black">
          {label}
        </div>
      </div>
    </div>
  );
}
