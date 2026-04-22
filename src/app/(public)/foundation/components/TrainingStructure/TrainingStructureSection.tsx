'use client';
import ProgramLevel from '../ProgramLevel';
import { useReveal } from '@/utils/useReveal';

export default function TrainingStructureSection() {
  const containerRef = useReveal();
  return (
    <>
      <section ref={containerRef} className="relative py-24 bg-ignite-800 border-y border-ignite-700 overflow-hidden w-screen -mx-[calc(50vw-50%)]">
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-4 reveal-scale">
              <div className="w-8 h-[2px] bg-ignite-secondary"></div>
              <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">
                Progression System
              </span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
                TRAINING <span className="text-ignite-secondary">STRUCTURE</span>
              </h2>
              <p className="text-ignite-gray-600 max-w-md text-sm leading-relaxed">
                A tiered progression system designed to take you from a casual enthusiast to a
                professional athlete.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="reveal delay-100">
              <ProgramLevel
                level="Basic"
                duration="1-3 Months"
                index={1}
                desc="Fundamentals of competitive play and team dynamics."
                features={['Mechanic refinement', 'Communication basics', 'Mental resilience intro']}
              />
            </div>
            <div className="reveal delay-200">
              <ProgramLevel
                level="Intermediate"
                duration="3-6 Months"
                index={2}
                desc="Advanced strategies and tournament preparation."
                features={['Strategic map play', 'Role specialization', 'Video analysis sessions']}
              />
            </div>
            <div className="reveal delay-300">
              <ProgramLevel
                level="Pro Development"
                duration="6-12 Months"
                index={3}
                desc="Elite performance and professional exposure."
                features={['High-stakes matches', 'Sponsorship training', 'Career management']}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
