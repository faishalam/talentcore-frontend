export default function ValueCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="group bg-ignite-800 border border-ignite-700 p-8 hover:border-ignite-primary/30 transition-all hover-lift relative overflow-hidden h-full">
      <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-ignite-primary/10 group-hover:border-ignite-accent/30 transition-colors"></div>
      <div className="w-12 h-12 bg-gradient-to-br from-ignite-primary/20 to-ignite-accent/10 clip-corner flex items-center justify-center text-ignite-accent mb-6 group-hover:from-ignite-primary/30 transition-all">
        {icon}
      </div>
      <h3 className="text-lg font-black text-white mb-3 uppercase tracking-wide">{title}</h3>
      <p className="text-ignite-gray-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
