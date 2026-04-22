import {
  Lightbulb,
  Newspaper,
  FileText,
  Code,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import useNewsDetailContext from '../hooks';

const STEPS = [
  {
    icon: <Newspaper size={14} />,
    title: 'Informasi News',
    desc: 'Fill title, select type, and upload thumbnail',
    color: 'text-ignite-primary',
    borderColor: 'border-ignite-primary/20',
  },
  {
    icon: <FileText size={14} />,
    title: 'Deskripsi',
    desc: 'Tulis ringkasan singkat untuk preview card',
    color: 'text-ignite-secondary',
    borderColor: 'border-ignite-secondary/20',
  },
  {
    icon: <Code size={14} />,
    title: 'Konten',
    desc: 'Tulis isi berita dengan rich text editor',
    color: 'text-ignite-accent',
    borderColor: 'border-ignite-accent/20',
  },
  {
    icon: <CheckCircle2 size={14} />,
    title: 'Submit',
    desc: 'Review dan simpan berita',
    color: 'text-emerald-500',
    borderColor: 'border-emerald-500/20',
  },
];

const TIPS = [
  'Title should be engaging and informative',
  'Choose "News" for general news, "Program" for program articles',
  'Gunakan URL thumbnail yang valid (https://...)',
  'Deskripsi akan tampil di card preview — buat singkat & padat',
  'Gunakan editor untuk formatting konten (bold, list, heading, dll)',
];

export default function QuickTips() {
  const { mode } = useNewsDetailContext();
  const modeKey = (mode || 'create') as 'create' | 'update' | 'view';

  return (
    <div className="space-y-4 top-6">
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
