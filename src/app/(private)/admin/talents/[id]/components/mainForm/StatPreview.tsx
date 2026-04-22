export const StatPreview = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) => (
  <div className="bg-ignite-900/30 border border-ignite-700 p-4 clip-corner text-center">
    <div className="text-slate-400 mb-2">{icon}</div>
    <div className="text-xl font-black text-white tracking-tight">{value || '—'}</div>
    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
      {label}
    </div>
  </div>
);
