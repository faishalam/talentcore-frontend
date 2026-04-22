'use client';

import { useReveal } from '@/utils/useReveal';
import { CheckCircle2, ChevronRight, Crosshair, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export default function CareerPage() {
  const containerRef = useReveal();
  return (
    <>
      <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

        <div className="relative z-10 py-24">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-3 px-4 py-2 bg-ignite-800 border border-ignite-accent/20 clip-corner mb-8 reveal-scale">
              <Zap size={14} className="text-ignite-accent" />
              <span className="text-ignite-accent text-[10px] font-black uppercase tracking-[0.2em]">
                Recruitment Open
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-6 reveal">
              JOIN THE
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ignite-accent via-ignite-primary to-ignite-secondary">
                ECOSYSTEM
              </span>
            </h1>
            <p className="text-ignite-gray-400 max-w-2xl mx-auto text-lg reveal delay-100">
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
                className="group relative bg-ignite-800 border border-ignite-700 p-8 md:p-10 text-left hover:border-ignite-primary/40 transition-all hover-lift overflow-hidden block"
              >
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-ignite-primary/10 group-hover:border-ignite-primary/30 transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-ignite-primary/10 group-hover:border-ignite-primary/30 transition-colors"></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-ignite-primary/5 blur-[60px] rounded-full group-hover:bg-ignite-primary/10 transition-all"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-ignite-primary/20 to-ignite-accent/10 clip-corner flex items-center justify-center text-ignite-accent mb-8 group-hover:from-ignite-primary/30 transition-all">
                    <Crosshair size={28} />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">
                    Talent Recruitment
                  </h3>
                  <p className="text-ignite-gray-600 mb-8 leading-relaxed text-sm">
                    For aspiring players, streamers, and competitive gaming athletes looking for
                    professional training and representation.
                  </p>
                  <ul className="space-y-3 mb-10">
                    {[
                      'Direct Pro Pipeline',
                      'Full Scholarship Training',
                      'Premium Welfare Facilities',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-sm text-ignite-gray-100">
                        <CheckCircle2 size={14} className="text-ignite-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center text-ignite-primary font-black uppercase tracking-widest text-xs">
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
                className="group relative bg-ignite-800 border border-ignite-700 p-8 md:p-10 text-left hover:border-ignite-secondary/40 transition-all hover-lift overflow-hidden block"
              >
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-ignite-secondary/10 group-hover:border-ignite-secondary/30 transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-ignite-secondary/10 group-hover:border-ignite-secondary/30 transition-colors"></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-ignite-secondary/5 blur-[60px] rounded-full group-hover:bg-ignite-secondary/10 transition-all"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-ignite-secondary/20 to-ignite-primary/10 clip-corner flex items-center justify-center text-ignite-secondary mb-8 group-hover:from-ignite-secondary/30 transition-all">
                    <Shield size={28} />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">
                    Staff &amp; Volunteer
                  </h3>
                  <p className="text-ignite-gray-600 mb-8 leading-relaxed text-sm">
                    For coaches, analysts, content creators, event managers, and those passionate
                    about building the esport industry.
                  </p>
                  <ul className="space-y-3 mb-10">
                    {['Collaborative Environment', 'Industry Networking', 'Skill Development'].map(
                      (item, idx) => (
                        <li key={idx} className="flex items-center space-x-3 text-sm text-ignite-gray-100">
                          <CheckCircle2 size={14} className="text-ignite-secondary" />
                          <span>{item}</span>
                        </li>
                      ),
                    )}
                  </ul>
                  <div className="flex items-center text-ignite-secondary font-black uppercase tracking-widest text-xs">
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
