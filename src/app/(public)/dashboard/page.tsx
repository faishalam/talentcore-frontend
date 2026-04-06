'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Trophy, Target, Users, Quote, ShieldCheck, Globe } from 'lucide-react';

/* ─────────────────────────────────────────────
   useInView — fires once when element enters viewport
   ───────────────────────────────────────────── */
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}
const fadeUp = (visible: boolean, delay = 0): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateY(0)' : 'translateY(36px)',
  transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
});

const fadeLeft = (visible: boolean, delay = 0): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateX(0)' : 'translateX(-48px)',
  transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
});

const fadeRight = (visible: boolean, delay = 0): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateX(0)' : 'translateX(48px)',
  transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
});

const scaleIn = (visible: boolean, delay = 0): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'scale(1)' : 'scale(0.92)',
  transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
});

/* ─────────────────────────────────────────────
   Count-up for stat numbers
   ───────────────────────────────────────────── */
function useCountUp(target: number, active: boolean, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    let raf: number;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return val;
}

/* ─────────────────────────────────────────────
   StatCard with count-up
   ───────────────────────────────────────────── */
function StatCard({
  label,
  value,
  active,
  delay = 0,
}: {
  label: string;
  value: string;
  active: boolean;
  delay?: number;
}) {
  const numeric = parseInt(value.replace(/\D/g, ''), 10) || 0;
  const suffix = value.replace(/[\d]/g, '');
  const count = useCountUp(numeric, active, 1200);

  return (
    <div
      className="text-center p-6 bg-slate-900/50 border border-slate-800 rounded-2xl"
      style={fadeUp(active, delay)}
    >
      <div className="text-3xl font-black text-white mb-1 tracking-tight">
        {active ? `${count}${suffix}` : value}
      </div>
      <div className="text-cyan-400 text-xs uppercase tracking-widest font-bold">{label}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FeatureCard with hover + reveal
   ───────────────────────────────────────────── */
function FeatureCard({
  icon,
  title,
  desc,
  visible,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  visible: boolean;
  delay?: number;
}) {
  return (
    <div
      className="p-8 bg-slate-900 border border-slate-800 rounded-3xl hover:border-cyan-500/50 transition-colors group cursor-default"
      style={{
        ...fadeUp(visible, delay),
      }}
    >
      <div className="w-12 h-12 bg-cyan-400/10 rounded-xl flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 group-hover:bg-cyan-400/20 transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-100 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PublicHome
   ══════════════════════════════════════════════= */
export default function PublicHome() {
  const { ref: statsRef, visible: statsVisible } = useInView(0.3);
  const { ref: featuresRef, visible: featuresVisible } = useInView(0.1);
  const { ref: featureTitleRef, visible: featureTitleVisible } = useInView(0.2);
  const { ref: quoteRef, visible: quoteVisible } = useInView(0.15);
  const { ref: partnersRef, visible: partnersVisible } = useInView(0.2);
  const { ref: ctaRef, visible: ctaVisible } = useInView(0.15);

  return (
    <div className="space-y-20 pb-20">
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 z-0" />
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-purple-700/10 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 -left-32 w-[500px] h-[500px] bg-cyan-700/10 blur-[160px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
          {/* Left text — fixed entry animation on mount */}
          <div
            className="space-y-8"
            style={{
              animation: 'heroSlideIn 0.8s cubic-bezier(0.22,1,0.36,1) both',
            }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <span>Next Gen Esport Philanthropy</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tighter">
              EMPOWERING{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">
                ESPORT TALENTS
              </span>{' '}
              FROM THE CORE
            </h1>

            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              We provide professional-grade resources, structured coaching, and sustainable career
              paths for the next generation of competitive gaming champions.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                href="/career/talent"
                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-white rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-xl shadow-cyan-500/30 flex items-center justify-center space-x-2 hover:-translate-y-1"
              >
                <span>Join As Talent</span>
                <ChevronRight size={18} />
              </Link>
              <Link
                href="/foundation/about"
                className="px-8 py-4 bg-slate-900/70 border border-slate-700 hover:bg-slate-800 hover:border-cyan-500/40 text-white rounded-xl font-bold text-sm uppercase tracking-wider transition-all backdrop-blur flex items-center justify-center"
              >
                Learn Our Mission
              </Link>
            </div>

            {/* Stat numbers with count-up */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/50"
            >
              <StatCard value="250+" label="Talents Binaan" active={statsVisible} delay={0} />
              <StatCard value="15+" label="Active Pro" active={statsVisible} delay={120} />
              <StatCard value="5" label="Game Divisions" active={statsVisible} delay={240} />
            </div>
          </div>

          {/* Right decorative area */}
          <div
            className="relative hidden lg:block"
            style={{
              animation: 'heroZoomIn 1.1s cubic-bezier(0.22,1,0.36,1) 0.15s both',
            }}
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl hover:shadow-cyan-500/20 hover:shadow-2xl transition-all duration-700 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/seed/esport/800/600"
                alt="Talent Training"
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent group-hover:via-slate-950/30 transition-all duration-700"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex items-center space-x-3 mb-2">
                  <Trophy
                    className="text-cyan-400 group-hover:scale-110 transition-transform duration-500"
                    size={24}
                  />
                  <span className="text-white font-bold uppercase tracking-widest text-xs group-hover:text-cyan-300 transition-colors duration-500">
                    Featured Moment
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors duration-500">
                  Delta Force: National Invitational Winner 2024
                </h3>
              </div>
            </div>
            {/* Floating Element */}
            <div
              className="absolute -bottom-6 -right-6 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl z-20 flex items-center space-x-4 hover:bg-slate-800 hover:border-cyan-500/40 transition-all duration-500"
              style={{ animation: 'floatCard 5s ease-in-out infinite 0.5s' }}
            >
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center hover:bg-cyan-500/40 transition-all duration-500">
                <Users className="text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest hover:text-cyan-300 transition-colors duration-500">
                  Active Members
                </p>
                <p className="text-lg font-black text-white">1,200+</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent z-10 pointer-events-none" />
      </section>

      {/* ── WHY TALENTCORE — Feature Cards ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={featureTitleRef} className="text-center max-w-3xl mx-auto mb-16">
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight"
            style={fadeUp(featureTitleVisible, 0)}
          >
            WHY TALENTCORE?
          </h2>
          <p className="text-slate-400 leading-relaxed" style={fadeUp(featureTitleVisible, 120)}>
            We don&apos;t just find players; we build professionals. Our ecosystem is designed to
            nurture talent from the ground up.
          </p>
        </div>

        <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            visible={featuresVisible}
            delay={0}
            icon={<Target size={24} />}
            title="Professional Curriculum"
            desc="Structured training programs from Basic to Pro levels, led by industry veterans and ex-professionals."
          />
          <FeatureCard
            visible={featuresVisible}
            delay={150}
            icon={<ShieldCheck size={24} />}
            title="Talent Welfare"
            desc="Priority on physical health, mental wellbeing, and sustainable career development for all our athletes."
          />
          <FeatureCard
            visible={featuresVisible}
            delay={300}
            icon={<Globe size={24} />}
            title="Global Pipeline"
            desc="Direct pathways to top-tier organizations and professional leagues across Asia and beyond."
          />
        </div>
      </section>

      {/* ── FOUNDER QUOTE ── */}
      <section className="bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
          <Quote size={200} className="text-cyan-400" />
        </div>

        <div ref={quoteRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Photo — slides in from left */}
            <div style={fadeLeft(quoteVisible, 0)} className="flex-shrink-0">
              <div className="w-48 h-48 rounded-full border-4 border-cyan-500/20 p-2 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://picsum.photos/seed/founder/200/200"
                  alt="Founder"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            {/* Text — slides in from right */}
            <div className="flex-grow" style={fadeRight(quoteVisible, 120)}>
              <Quote size={48} className="text-cyan-400 mb-6 opacity-40" />
              <p className="text-2xl md:text-3xl font-medium text-slate-200 leading-relaxed mb-8 italic">
                &quot;Esports is no longer just a hobby; it&apos;s a future. Our mission is to
                ensure that every passionate gamer has the foundation they need to turn that dream
                into a reality.&quot;
              </p>
              <div>
                <h4 className="text-white font-bold text-lg">Alex &apos;Core&apos; Pratama</h4>
                <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest">
                  Founder &amp; Chairman, TalentCore Foundation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={partnersRef} className="text-center mb-12">
          <p
            className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-8"
            style={fadeUp(partnersVisible, 0)}
          >
            Trusted by Global Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {['RAZER', 'LOGITECH', 'NVIDIA', 'INTEL', 'ASUS'].map((brand, i) => (
              <div
                key={brand}
                className="text-2xl font-black text-white italic tracking-tighter"
                style={{
                  ...scaleIn(partnersVisible, i * 80),
                  opacity: partnersVisible ? 0.4 : 0,
                  filter: partnersVisible ? 'grayscale(1)' : 'grayscale(1)',
                }}
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ctaRef} style={scaleIn(ctaVisible, 0)}>
          <div className="bg-gradient-to-r from-cyan-600 to-purple-600 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
            {/* Background detail lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
              <div className="grid grid-cols-12 gap-4 h-full items-end pb-4">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="bg-white/20 h-8 rounded-full w-1" />
                ))}
              </div>
            </div>

            <h2
              className="text-4xl md:text-6xl font-black text-white mb-8 relative z-10 leading-tight"
              style={fadeUp(ctaVisible, 100)}
            >
              READY TO START YOUR <br /> PROFESSIONAL JOURNEY?
            </h2>

            <div
              className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 relative z-10"
              style={fadeUp(ctaVisible, 240)}
            >
              <Link
                href="/career/talent"
                className="px-12 py-5 bg-white text-slate-900 rounded-2xl font-black uppercase text-sm tracking-widest hover:scale-105 transition-transform shadow-2xl"
              >
                Recruitment Open
              </Link>
              <Link
                href="/contact"
                className="px-12 py-5 bg-slate-900/40 text-white border border-white/20 backdrop-blur rounded-2xl font-black uppercase text-sm tracking-widest hover:bg-slate-900/60 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
