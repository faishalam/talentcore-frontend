import {
  Lightbulb,
  User,
  Mail,
  Lock,
  Shield,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import useUserDetailContext from '../hooks';

const STEPS = [
  {
    icon: <User size={14} />,
    title: 'Username',
    desc: 'Identitas unik untuk login',
    color: 'text-ignite-primary',
    borderColor: 'border-ignite-primary/20',
  },
  {
    icon: <Mail size={14} />,
    title: 'Email',
    desc: 'Active email for the account',
    color: 'text-ignite-secondary',
    borderColor: 'border-ignite-secondary/20',
  },
  {
    icon: <Lock size={14} />,
    title: 'Password',
    desc: 'Minimal 6 karakter',
    color: 'text-emerald-500',
    borderColor: 'border-emerald-500/20',
  },
  {
    icon: <Shield size={14} />,
    title: 'Role',
    desc: 'Set user access rights',
    color: 'text-ignite-accent',
    borderColor: 'border-ignite-accent/20',
  },
];

const TIPS = [
  'Username must be unique, avoid special characters',
  'Gunakan email yang valid dan dapat dihubungi',
  'Password must be at least 6 characters, use a strong combination',
  'Saat update, kosongkan password jika tidak ingin diubah',
  'Select role according to required access level',
];

export default function QuickTips() {
  const { mode } = useUserDetailContext();
  const modeKey = (mode || 'create') as 'create' | 'update' | 'view';

  return (
    <div className="space-y-4 top-6">
      <div className="relative bg-ignite-800 border border-ignite-700 p-4">
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-ignite-primary/10" />

        <div className="flex items-center gap-2 mb-4">
          <Lightbulb size={14} className="text-ignite-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ignite-primary">
            Flow Pengisian
          </span>
        </div>

        <div className="space-y-1">
          {STEPS.map((step, i) => (
            <div key={i}>
              <div
                className={`flex items-center gap-3 p-2.5 border ${step.borderColor} bg-ignite-900/30`}
              >
                <div className={`flex-shrink-0 ${step.color}`}>{step.icon}</div>
                <div className="min-w-0">
                  <p className={`text-[10px] font-black uppercase tracking-widest ${step.color}`}>
                    {step.title}
                  </p>
                  <p className="text-[10px] text-slate-500 leading-snug truncate">{step.desc}</p>
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <ArrowRight size={10} className="text-ignite-700 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {modeKey !== 'view' && (
        <div className="relative bg-ignite-800 border border-ignite-700 p-4">
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-ignite-secondary/10" />

          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 size={14} className="text-ignite-secondary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ignite-secondary">
              Tips
            </span>
          </div>

          <ul className="space-y-2">
            {TIPS.map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-ignite-primary text-xs leading-tight">•</span>
                <span className="text-slate-400 text-[11px] leading-snug">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
