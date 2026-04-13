import { useReveal } from '@/utils/useReveal';
import { CheckCircle2, ChevronRight, Crosshair, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export default function CareerPage() {
  const containerRef = useReveal();
  return (
    <>
      <div ref={containerRef} className="relative min-h-screen bg-[#0A0A0A]">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

        <div className="relative z-10 py-24">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-3 px-4 py-2 bg-[#1C1C1C] border border-[#F5E600]/20 clip-corner mb-8 reveal-scale">
              <Zap size={14} className="text-[#F5E600]" />
              <span className="text-[#F5E600] text-[10px] font-black uppercase tracking-[0.2em]">
                Recruitment Open
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-6 reveal">
              JOIN THE
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5E600] via-[#FF6B00] to-[#FF9900]">
                ECOSYSTEM
              </span>
            </h1>
            <p className="text-[#888] max-w-2xl mx-auto text-lg reveal delay-100">
              We are looking for dedicated individuals to join our mission of professionalizing
              esports. Choose your pathway below.
            </p>
          </div>

          {/* Path Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Talent Path */}
            <div className="reveal-left delay-200">
              <Link
                href="/career/talent"
                className="group relative bg-[#1C1C1C] border border-[#2A2A2A] p-8 md:p-10 text-left hover:border-[#FF6B00]/40 transition-all hover-lift overflow-hidden block"
              >
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#FF6B00]/10 group-hover:border-[#FF6B00]/30 transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#FF6B00]/10 group-hover:border-[#FF6B00]/30 transition-colors"></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#FF6B00]/5 blur-[60px] rounded-full group-hover:bg-[#FF6B00]/10 transition-all"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FF6B00]/20 to-[#F5E600]/10 clip-corner flex items-center justify-center text-[#F5E600] mb-8 group-hover:from-[#FF6B00]/30 transition-all">
                    <Crosshair size={28} />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">
                    Talent Recruitment
                  </h3>
                  <p className="text-[#666] mb-8 leading-relaxed text-sm">
                    For aspiring players, streamers, and competitive gaming athletes looking for
                    professional training and representation.
                  </p>
                  <ul className="space-y-3 mb-10">
                    {[
                      'Direct Pro Pipeline',
                      'Full Scholarship Training',
                      'Premium Welfare Facilities',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-sm text-[#ccc]">
                        <CheckCircle2 size={14} className="text-[#FF6B00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center text-[#FF6B00] font-black uppercase tracking-widest text-xs">
                    Open Registration{' '}
                    <ChevronRight
                      size={14}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            </div>

            {/* Staff Path */}
            <div className="reveal-right delay-300">
              <Link
                href="/career/staff"
                className="group relative bg-[#1C1C1C] border border-[#2A2A2A] p-8 md:p-10 text-left hover:border-[#FF9900]/40 transition-all hover-lift overflow-hidden block"
              >
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#FF9900]/10 group-hover:border-[#FF9900]/30 transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#FF9900]/10 group-hover:border-[#FF9900]/30 transition-colors"></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#FF9900]/5 blur-[60px] rounded-full group-hover:bg-[#FF9900]/10 transition-all"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FF9900]/20 to-[#FF6B00]/10 clip-corner flex items-center justify-center text-[#FF9900] mb-8 group-hover:from-[#FF9900]/30 transition-all">
                    <Shield size={28} />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">
                    Staff &amp; Volunteer
                  </h3>
                  <p className="text-[#666] mb-8 leading-relaxed text-sm">
                    For coaches, analysts, content creators, event managers, and those passionate
                    about building the esport industry.
                  </p>
                  <ul className="space-y-3 mb-10">
                    {['Collaborative Environment', 'Industry Networking', 'Skill Development'].map(
                      (item, idx) => (
                        <li key={idx} className="flex items-center space-x-3 text-sm text-[#ccc]">
                          <CheckCircle2 size={14} className="text-[#FF9900]" />
                          <span>{item}</span>
                        </li>
                      ),
                    )}
                  </ul>
                  <div className="flex items-center text-[#FF9900] font-black uppercase tracking-widest text-xs">
                    View Open Positions{' '}
                    <ChevronRight
                      size={14}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
