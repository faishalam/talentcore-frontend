import { ArrowRight } from 'lucide-react';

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
    <div className="group relative hover-lift">
      <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#FF6B00]/20 group-hover:border-[#F5E600]/40 transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#FF6B00]/20 group-hover:border-[#F5E600]/40 transition-colors"></div>

      <div className="p-8 bg-[#1C1C1C] border border-[#2A2A2A] group-hover:border-[#F5E600]/30 transition-all">
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B00]/20 to-[#F5E600]/10 clip-corner flex items-center justify-center text-[#F5E600] group-hover:from-[#FF6B00]/30 group-hover:to-[#F5E600]/20 transition-all">
            {icon}
          </div>
          <span className="text-[#2A2A2A] text-4xl font-black italic group-hover:text-[#F5E600]/10 transition-colors">
            0{index}
          </span>
        </div>
        <h3 className="text-lg font-black text-white mb-3 uppercase tracking-wide">{title}</h3>
        <p className="text-[#666] text-sm leading-relaxed">{desc}</p>
        <div className="mt-6 flex items-center text-[#FF6B00] text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Learn More</span>
          <ArrowRight size={12} className="ml-2" />
        </div>
      </div>
    </div>
  );
}
