'use client';
import { useReveal } from '@/utils/useReveal';

const brands = [
  'RAZER',
  'LOGITECH',
  'NVIDIA',
  'INTEL',
  'ASUS',
  'MICROSOFT',
  'SONY',
  'APPLE',
  'SAMSUNG',
  'DELL',
  'HP',
];

export default function PartnerSection() {
  const containerRef = useReveal();
  return (
    <section ref={containerRef} className="py-24 w-screen -mx-[calc(50vw-50%)] overflow-hidden">
      <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-8 text-center reveal-fade">
        Trusted by Global Leaders
      </p>
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />

        <div className="flex animate-marquee whitespace-nowrap opacity-40 grayscale hover:opacity-60 transition-opacity duration-500">
          {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="mx-8 md:mx-12 text-2xl font-black text-white italic tracking-tighter inline-block"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
