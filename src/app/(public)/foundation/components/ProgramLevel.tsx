export default function ProgramLevel({
  level,
  duration,
  desc,
  features,
  index,
}: {
  level: string;
  duration: string;
  desc: string;
  features: string[];
  index: number;
}) {
  return (
    <div className="group relative bg-ignite-800 w-full border border-ignite-700 hover:border-ignite-primary/30 p-8 overflow-hidden transition-all hover-lift h-full flex flex-col">
      {/* Large background letter */}
      <div className="absolute -top-4 -right-2 text-[120px] font-black text-ignite-gray-950 leading-none italic uppercase select-none group-hover:text-ignite-accent/5 transition-colors">
        {level[0]}
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-ignite-primary/40 via-transparent to-transparent group-hover:from-ignite-accent/60 transition-colors"></div>

      <div className="relative z-10 flex flex-col flex-1 w-full">
        <div className="flex items-center gap-3 mb-6">
          <span className="px-2 py-1 bg-ignite-primary/10 border border-ignite-primary/20 text-ignite-primary text-[8px] font-black uppercase tracking-widest">
            {index}
          </span>
          <span className="text-ignite-gray-600 text-[10px] font-bold uppercase tracking-widest">
            {duration}
          </span>
        </div>
        <h3 className="text-2xl font-black text-white uppercase mb-3 tracking-tight">{level}</h3>
        <p className="text-ignite-gray-600 text-sm mb-8 leading-relaxed">{desc}</p>
        <ul className="space-y-3 mt-auto">
          {features.map((f, i) => (
            <li key={i} className="flex items-center space-x-3 text-sm text-ignite-gray-100">
              <div className="w-1.5 h-1.5 bg-ignite-primary clip-corner flex-shrink-0"></div>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
