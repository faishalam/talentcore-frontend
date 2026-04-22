const SectionHeader = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <div className="flex items-start gap-4 mb-6">
    <div className="w-10 h-10 bg-ignite-primary/10 border border-ignite-primary/20 flex items-center justify-center clip-corner flex-shrink-0">
      <span className="text-ignite-primary">{icon}</span>
    </div>
    <div>
      <h3 className="text-sm font-black text-white uppercase tracking-widest">{title}</h3>
      <p className="text-slate-400 text-xs mt-1">{subtitle}</p>
    </div>
  </div>
);

export default SectionHeader;
