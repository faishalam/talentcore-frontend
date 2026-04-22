import { ToggleRight, Zap, Clock, Power } from 'lucide-react';
import { Controller, FieldPath } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import { useOfficeDetailContext } from '../../hooks';
import { TOfficeFormInput } from '../../validator';

type ToggleConfig = {
  name: Extract<FieldPath<TOfficeFormInput>, 'is_head_office' | 'is_future_plan' | 'is_active'>;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  activeColor: string;
};

const TOGGLES: ToggleConfig[] = [
  {
    name: 'is_active',
    icon: <Power size={16} />,
    title: 'Active',
    subtitle: 'Show this office on the public page',
    activeColor: 'emerald',
  },
  {
    name: 'is_head_office',
    icon: <Zap size={16} />,
    title: 'Head Office',
    subtitle: 'Tandai sebagai kantor pusat',
    activeColor: 'ignite-primary',
  },
  {
    name: 'is_future_plan',
    icon: <Clock size={16} />,
    title: 'Future Plan',
    subtitle: 'Office still in expansion plan',
    activeColor: 'ignite-accent',
  },
];

export default function OfficeStatus() {
  const { controlOfficeForm, mode } = useOfficeDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-accent/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-accent/10" />

      <SectionHeader
        icon={<ToggleRight size={18} />}
        title="Office Status"
        subtitle="Set visibility status and office type"
      />

      <div className="space-y-3">
        {TOGGLES.map((toggle) => (
          <Controller
            key={toggle.name}
            name={toggle.name}
            control={controlOfficeForm}
            render={({ field }) => {
              const isOn = !!field.value;
              const colorClasses =
                toggle.activeColor === 'emerald'
                  ? {
                      border: isOn ? 'border-emerald-500/30' : 'border-slate-600/40',
                      bg: isOn ? 'bg-emerald-500/5' : 'bg-slate-700/10',
                      iconBg: isOn ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-slate-700/30 border-slate-600/40 text-slate-400',
                      text: isOn ? 'text-emerald-400' : 'text-slate-300',
                      switchBg: isOn ? 'bg-emerald-500' : 'bg-slate-600',
                    }
                  : toggle.activeColor === 'ignite-primary'
                    ? {
                        border: isOn ? 'border-ignite-primary/30' : 'border-slate-600/40',
                        bg: isOn ? 'bg-ignite-primary/5' : 'bg-slate-700/10',
                        iconBg: isOn ? 'bg-ignite-primary/10 border-ignite-primary/30 text-ignite-primary' : 'bg-slate-700/30 border-slate-600/40 text-slate-400',
                        text: isOn ? 'text-ignite-primary' : 'text-slate-300',
                        switchBg: isOn ? 'bg-ignite-primary' : 'bg-slate-600',
                      }
                    : {
                        border: isOn ? 'border-ignite-accent/30' : 'border-slate-600/40',
                        bg: isOn ? 'bg-ignite-accent/5' : 'bg-slate-700/10',
                        iconBg: isOn ? 'bg-ignite-accent/10 border-ignite-accent/30 text-ignite-accent' : 'bg-slate-700/30 border-slate-600/40 text-slate-400',
                        text: isOn ? 'text-ignite-accent' : 'text-slate-300',
                        switchBg: isOn ? 'bg-ignite-accent' : 'bg-slate-600',
                      };

              return (
                <div
                  className={`relative flex items-center justify-between gap-4 p-5 border transition-colors ${colorClasses.border} ${colorClasses.bg}`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 flex items-center justify-center clip-corner border flex-shrink-0 transition-colors ${colorClasses.iconBg}`}
                    >
                      {toggle.icon}
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-black uppercase tracking-widest ${colorClasses.text}`}
                      >
                        {toggle.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {toggle.subtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => !isView && field.onChange(!isOn)}
                    disabled={isView}
                    className={`relative inline-flex w-14 h-7 rounded-full transition-colors duration-300 flex-shrink-0 ${colorClasses.switchBg} ${
                      isView ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-90'
                    }`}
                    aria-label={`Toggle ${toggle.name}`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        isOn ? 'translate-x-7' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            }}
          />
        ))}
      </div>
    </div>
  );
}
