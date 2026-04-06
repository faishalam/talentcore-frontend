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
    <div className="group bg-[#1C1C1C] border border-[#2A2A2A] p-8 hover:border-[#FF6B00]/30 transition-all hover-lift relative overflow-hidden">
      <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-[#FF6B00]/10 group-hover:border-[#F5E600]/30 transition-colors"></div>
      <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B00]/20 to-[#F5E600]/10 clip-corner flex items-center justify-center text-[#F5E600] mb-6 group-hover:from-[#FF6B00]/30 transition-all">
        {icon}
      </div>
      <h3 className="text-lg font-black text-white mb-3 uppercase tracking-wide">{title}</h3>
      <p className="text-[#666] text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
