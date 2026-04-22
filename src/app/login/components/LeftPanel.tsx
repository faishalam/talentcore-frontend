import { Gamepad2, Swords, Trophy, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

const FloatingParticle = ({
  delay,
  x,
  y,
  size,
}: {
  delay: number;
  x: number;
  y: number;
  size: number;
}) => (
  <div
    className="absolute rounded-full bg-ignite-primary opacity-20"
    style={{
      left: `${x}%`,
      top: `${y}%`,
      width: size,
      height: size,
      animation: `float-particle ${4 + delay}s ease-in-out infinite ${delay}s`,
    }}
  />
);

const HudStat = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) => (
  <div className="flex items-center gap-3 px-4 py-3 bg-ignite-900/60 border border-ignite-700/50 backdrop-blur-sm">
    <div className="text-ignite-primary">{icon}</div>
    <div>
      <div className="text-white text-sm font-black tracking-tight">{value}</div>
      <div className="text-[9px] text-ignite-gray-600 uppercase tracking-[0.15em] font-bold">
        {label}
      </div>
    </div>
  </div>
);

export default function LeftPanel() {
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <>
      <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src="/assets/background-login.png" alt="" className="w-full h-full object-cover" />
        </div>
        {/* Dark overlay layers */}
        <div className="absolute inset-0 bg-ignite-900/60" />
        <div className="absolute inset-0 bg-gradient-to-br from-ignite-900/80 via-ignite-900/40 to-ignite-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ignite-900/90 via-transparent to-ignite-900/50" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-ignite-primary/8 blur-[200px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-ignite-accent/6 blur-[150px] rounded-full" />

        {/* Animated particles */}
        {mounted && (
          <>
            <FloatingParticle delay={0} x={20} y={30} size={4} />
            <FloatingParticle delay={1.5} x={70} y={20} size={3} />
            <FloatingParticle delay={0.8} x={40} y={70} size={5} />
            <FloatingParticle delay={2.2} x={80} y={60} size={3} />
            <FloatingParticle delay={1} x={15} y={80} size={4} />
            <FloatingParticle delay={3} x={60} y={45} size={3} />
          </>
        )}

        {/* Diagonal accent lines */}
        <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-ignite-primary/20 via-transparent to-ignite-accent/20" />
        <div className="absolute top-20 left-10 w-[1px] h-32 bg-gradient-to-b from-ignite-accent/30 to-transparent" />
        <div className="absolute top-20 left-10 w-20 h-[1px] bg-gradient-to-r from-ignite-accent/30 to-transparent" />

        {/* Top content */}
        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-20">
            <div className="relative">
              <div className="w-11 h-11 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center">
                <Trophy size={20} className="text-ignite-900" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner opacity-10 blur-md -z-10" />
            </div>
            <div>
              <div className="text-white text-sm font-black uppercase tracking-wider leading-none">
                TalentCore
              </div>
              <div className="text-[8px] text-ignite-primary font-bold uppercase tracking-[0.3em]">
                E-Sport Foundation
              </div>
            </div>
          </div>

          {/* Hero text */}
          <div className="space-y-5 max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-ignite-800/80 border border-ignite-primary/15 backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ignite-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-ignite-secondary" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-ignite-secondary">
                Season 2026 Active
              </span>
            </div>

            <h2 className="text-4xl xl:text-5xl font-black text-white uppercase tracking-tight leading-[0.95]">
              Command
              <br />
              Your <span className="text-ignite-accent">Arena</span>
            </h2>

            <p className="text-ignite-gray-600 text-sm leading-relaxed max-w-sm">
              Manage talents, teams, and esport competitions from one centralized dashboard. Build
              the future of Indonesian esport.
            </p>
          </div>
        </div>

        {/* Bottom HUD stats */}
        <div className="relative z-10">
          <div className="grid grid-cols-3 gap-3 mb-8">
            <HudStat icon={<Users size={16} />} value="120+" label="Active Talents" />
            <HudStat icon={<Gamepad2 size={16} />} value="8" label="Game Titles" />
            <HudStat icon={<Swords size={16} />} value="340+" label="Matches Played" />
          </div>

          {/* Bottom decorative line */}
          <div className="flex items-center gap-3">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-ignite-primary/30 to-transparent" />
            <span className="text-[8px] font-mono text-ignite-gray-800 tracking-widest">
              SYS://TALENTCORE_v3.2
            </span>
            <div className="h-[1px] w-12 bg-ignite-700" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-particle {
          0%,
          100% {
            transform: translateY(0px) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-20px) scale(1.5);
            opacity: 0.4;
          }
        }
      `}</style>
    </>
  );
}
