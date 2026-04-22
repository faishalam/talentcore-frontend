import { Eye, EyeOff } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import { useFaqDetailContext } from '../../hooks';

export default function FaqVisibility() {
  const { controlFaqForm, mode } = useFaqDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-emerald-500/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-emerald-500/10" />

      <SectionHeader
        icon={<Eye size={18} />}
        title="Status Tampil"
        subtitle="Toggle whether this FAQ is visible to the public"
      />

      <Controller
        name="is_show"
        control={controlFaqForm}
        render={({ field }) => {
          const isOn = !!field.value;
          return (
            <div
              className={`relative flex items-center justify-between gap-4 p-5 border transition-colors
                ${
                  isOn
                    ? 'border-emerald-500/30 bg-emerald-500/5'
                    : 'border-slate-600/40 bg-slate-700/10'
                }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`w-10 h-10 flex items-center justify-center clip-corner border flex-shrink-0 transition-colors
                    ${
                      isOn
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-slate-700/30 border-slate-600/40 text-slate-400'
                    }`}
                >
                  {isOn ? <Eye size={16} /> : <EyeOff size={16} />}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-black uppercase tracking-widest
                      ${isOn ? 'text-emerald-400' : 'text-slate-300'}`}
                  >
                    {isOn ? 'Ditampilkan' : 'Disembunyikan'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {isOn
                      ? 'FAQ ini akan terlihat oleh seluruh pengunjung website.'
                      : 'FAQ ini tidak akan terlihat oleh pengunjung website.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => !isView && field.onChange(!isOn)}
                disabled={isView}
                className={`relative inline-flex w-14 h-7 rounded-full transition-colors duration-300 flex-shrink-0
                  ${isOn ? 'bg-emerald-500' : 'bg-slate-600'}
                  ${isView ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-90'}`}
                aria-label="Toggle is_show"
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 flex items-center justify-center
                    ${isOn ? 'translate-x-7' : 'translate-x-0'}`}
                >
                  {isOn ? (
                    <Eye size={12} className="text-emerald-600" />
                  ) : (
                    <EyeOff size={12} className="text-slate-500" />
                  )}
                </span>
              </button>
            </div>
          );
        }}
      />
    </div>
  );
}
