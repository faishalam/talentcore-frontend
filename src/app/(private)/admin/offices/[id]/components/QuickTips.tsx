import {
  Lightbulb,
  Building2,
  Phone,
  MapPin,
  ToggleRight,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import useOfficeDetailContext from '../hooks';

const STEPS = [
  {
    icon: <Building2 size={14} />,
    title: 'Informasi Dasar',
    desc: 'Nama, kota, dan deskripsi kantor',
    color: 'text-ignite-primary',
    borderColor: 'border-ignite-primary/20',
  },
  {
    icon: <Phone size={14} />,
    title: 'Kontak',
    desc: 'Telepon, email, dan alamat',
    color: 'text-ignite-secondary',
    borderColor: 'border-ignite-secondary/20',
  },
  {
    icon: <MapPin size={14} />,
    title: 'Lokasi & Urutan',
    desc: 'Koordinat dan urutan tampil',
    color: 'text-emerald-500',
    borderColor: 'border-emerald-500/20',
  },
  {
    icon: <ToggleRight size={14} />,
    title: 'Status',
    desc: 'Head office, future plan, active',
    color: 'text-ignite-accent',
    borderColor: 'border-ignite-accent/20',
  },
];

const TIPS = [
  'Hanya satu kantor dapat ditandai sebagai Head Office',
  'Gunakan koordinat dari Google Maps untuk lat/lng',
  'Order determines display position on the public page',
  'Future Plan untuk kantor yang masih dalam perencanaan',
  'Disable offices that are no longer operating',
];

export default function QuickTips() {
  const { mode } = useOfficeDetailContext();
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
