import {
  Lightbulb,
  User,
  BarChart3,
  Camera,
  Award,
  CheckCircle2,
  ArrowRight,
  Eye,
  Pencil,
  Plus,
} from 'lucide-react';
import useTalentDetailContext from '../hooks';

const STEPS = [
  {
    icon: <User size={14} />,
    title: 'Identitas',
    desc: 'Fill in full name and talent IGN',
    color: 'text-ignite-primary',
    borderColor: 'border-ignite-primary/20',
  },
  {
    icon: <BarChart3 size={14} />,
    title: 'Statistik',
    desc: 'Masukkan rank, KDA, winrate & total match',
    color: 'text-ignite-secondary',
    borderColor: 'border-ignite-secondary/20',
  },
  {
    icon: <Camera size={14} />,
    title: 'Foto & Bio',
    desc: 'Upload foto dan tulis bio singkat',
    color: 'text-ignite-accent',
    borderColor: 'border-ignite-accent/20',
  },
  {
    icon: <Award size={14} />,
    title: 'Achievement',
    desc: 'Add achievements (optional)',
    color: 'text-yellow-500',
    borderColor: 'border-yellow-500/20',
  },
  {
    icon: <CheckCircle2 size={14} />,
    title: 'Submit',
    desc: 'Review dan simpan data talent',
    color: 'text-emerald-500',
    borderColor: 'border-emerald-500/20',
  },
];

const MODE_INFO = {
  create: {
    icon: <Plus size={14} />,
    label: 'CREATE',
    desc: 'Register a new talent',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  update: {
    icon: <Pencil size={14} />,
    label: 'EDIT',
    desc: 'Update existing talent data',
    color: 'text-ignite-secondary',
    bg: 'bg-ignite-secondary/10',
    border: 'border-ignite-secondary/20',
  },
  view: {
    icon: <Eye size={14} />,
    label: 'VIEW',
    desc: 'Melihat detail talent (read-only)',
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    border: 'border-sky-500/20',
  },
};

const TIPS = [
  'IGN must be unique and match the in-game name',
  'Gunakan URL foto yang valid (https://...)',
  'KDA dan Winrate hanya menerima angka',
  'Bio maximum 500 characters',
  'Achievements are optional',
];

export default function QuickTips() {
  const { mode } = useTalentDetailContext();
  const modeKey = (mode || 'create') as keyof typeof MODE_INFO;
//   const modeInfo = MODE_INFO[modeKey];

  return (
    <div className="space-y-4 top-6">
      {/* Mode Badge */}
      {/* <div className={`${modeInfo.bg} border ${modeInfo.border} p-4`}>
        <div className="flex items-center gap-2 mb-2">
          <span className={modeInfo.color}>{modeInfo.icon}</span>
          <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${modeInfo.color}`}>
            Mode: {modeInfo.label}
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">{modeInfo.desc}</p>
      </div> */}

      {/* Flow Steps */}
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
              <div className={`flex items-center gap-3 p-2.5 border ${step.borderColor} bg-ignite-900/30`}>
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

      {/* Tips */}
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
                <span className="text-ignite-primary mt-0.5 text-[8px]">&#9670;</span>
                <span className="text-[10px] text-slate-400 leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
