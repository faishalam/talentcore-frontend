'use client';
import { Award, Rocket } from 'lucide-react';
import { useReveal } from '@/utils/useReveal';
import useFoundationPublicContext from '../hooks';

export default function VisiMissionSection() {
  const containerRef = useReveal();
  const { landingFoundationData } = useFoundationPublicContext();
  return (
    <>
      <section ref={containerRef} className="relative pt-24 bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F5E600]/5 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 reveal">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-[2px] bg-[#F5E600]"></div>
              <span className="text-[#F5E600] text-[10px] font-black uppercase tracking-[0.3em]">
                Our
              </span>
              <div className="w-8 h-[2px] bg-[#F5E600]"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase mb-4 tracking-tight">
              Vission <span className="text-[#FF6B00]">Mission</span>
            </h2>
          </div>
          {/* border pembatas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="bg-[#1C1C1C] border border-[#2A2A2A] p-8 md:p-10 relative overflow-hidden group hover:border-[#FF6B00]/30 transition-all reveal-left">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF6B00] via-[#FF6B00]/30 to-transparent"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#FF6B00]/10 clip-corner flex items-center justify-center text-[#FF6B00]">
                  <Rocket size={20} />
                </div>
                <h3 className="text-xs font-black text-[#FF6B00] uppercase tracking-[0.2em]">
                  Our Mission
                </h3>
              </div>
              <p className="text-[#ccc] text-lg leading-relaxed">
                {landingFoundationData?.headline?.mission}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#1C1C1C] border border-[#2A2A2A] p-8 md:p-10 relative overflow-hidden group hover:border-[#F5E600]/30 transition-all reveal-right delay-100">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#F5E600] via-[#F5E600]/30 to-transparent"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#F5E600]/10 clip-corner flex items-center justify-center text-[#F5E600]">
                  <Award size={20} />
                </div>
                <h3 className="text-xs font-black text-[#F5E600] uppercase tracking-[0.2em]">
                  Our Vision
                </h3>
              </div>
              <p className="text-[#ccc] text-lg leading-relaxed">
                {landingFoundationData?.headline?.vision}
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-16 w-screen -mx-[calc(50vw-50%)]">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#F5E600]/40 to-transparent" />
        </div>
      </section>
    </>
  );
}
