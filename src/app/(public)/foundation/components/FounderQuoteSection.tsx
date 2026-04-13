'use client';
import { Quote } from 'lucide-react';
import { useReveal } from '@/utils/useReveal';
import useFoundationPublicContext from '../hooks';

export default function FounderQuoteSection() {
  const containerRef = useReveal();
  const { landingFoundationData } = useFoundationPublicContext();
  return (
    <>
      <section
        ref={containerRef}
        className="relative bg-[#0A0A0A] overflow-hidden w-screen -mx-[calc(50vw-50%)]"
      >
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#FF6B00]/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 text-center md:text-left">
            <div className="flex-shrink-0 relative reveal-left">
              <div className="w-48 h-48 clip-corner-lg overflow-hidden border-2 border-[#FF6B00]/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    landingFoundationData?.quote.photo_url ||
                    'https://picsum.photos/seed/founder/200/200'
                  }
                  alt={landingFoundationData?.quote.quote || 'Founder'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#F5E600] clip-corner"></div>
            </div>
            <div className="flex-grow reveal-right delay-100">
              <div className="flex items-center space-x-3 mb-6">
                <Quote size={24} className="text-[#FF6B00]" />
                <div className="w-12 h-[2px] bg-[#FF6B00]"></div>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-[#ccc] leading-relaxed mb-8">
                &quot;Esports is no longer just a hobby; it&apos;s a future. Our mission is to
                ensure that every passionate gamer has the{' '}
                <span className="text-[#F5E600] font-black">foundation</span> they need to turn that
                dream into a reality.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-[2px] bg-gradient-to-r from-[#FF6B00] to-transparent"></div>
                <div>
                  <h4 className="text-white font-black text-base uppercase tracking-wide">
                    {landingFoundationData?.quote.founder_name || 'John Doe'}
                  </h4>
                  <p className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.2em]">
                    Founder & Chairman
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
