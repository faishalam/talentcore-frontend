'use client';

export default function FeatureCard({
  icon,
  title,
  desc,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  index: number;
}) {
  return (
    <div className="group relative hover-lift h-full">
      <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-ignite-primary/20 group-hover:border-ignite-accent/40 transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-ignite-primary/20 group-hover:border-ignite-accent/40 transition-colors"></div>

      <div className="p-8 bg-ignite-800 border border-ignite-700 group-hover:border-ignite-accent/30 transition-all h-full">
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-ignite-primary/20 to-ignite-accent/10 clip-corner flex items-center justify-center text-ignite-accent group-hover:from-ignite-primary/30 group-hover:to-ignite-accent/20 transition-all">
            {icon}
          </div>
          <span className="text-ignite-700 text-4xl font-black italic group-hover:text-ignite-accent/10 transition-colors">
            0{index}
          </span>
        </div>
        <h3 className="text-lg font-black text-white mb-3 uppercase tracking-wide">{title}</h3>
        <p className="text-ignite-gray-600 text-sm leading-relaxed">{desc}</p>
        {/* <div className="mt-6 flex items-center text-ignite-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Learn More</span>
          <ArrowRight size={12} className="ml-2" />
        </div> */}
      </div>
    </div>
  );
}
