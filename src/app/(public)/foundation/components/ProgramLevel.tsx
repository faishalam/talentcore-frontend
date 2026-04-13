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
    <div className="group relative bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/30 p-8 overflow-hidden transition-all hover-lift">
      {/* Large background letter */}
      <div className="absolute -top-4 -right-2 text-[120px] font-black text-[#222] leading-none italic uppercase select-none group-hover:text-[#F5E600]/5 transition-colors">
        {level[0]}
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF6B00]/40 via-transparent to-transparent group-hover:from-[#F5E600]/60 transition-colors"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="px-2 py-1 bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-[8px] font-black uppercase tracking-widest">
            {index}
          </span>
          <span className="text-[#666] text-[10px] font-bold uppercase tracking-widest">
            {duration}
          </span>
        </div>
        <h3 className="text-2xl font-black text-white uppercase mb-3 tracking-tight">{level}</h3>
        <p className="text-[#666] text-sm mb-8 leading-relaxed">{desc}</p>
        <ul className="space-y-3">
          {features.map((f, i) => (
            <li key={i} className="flex items-center space-x-3 text-sm text-[#ccc]">
              <div className="w-1.5 h-1.5 bg-[#FF6B00] clip-corner flex-shrink-0"></div>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
