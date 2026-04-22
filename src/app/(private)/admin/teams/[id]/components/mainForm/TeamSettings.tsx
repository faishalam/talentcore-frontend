import { Settings } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import { useTeamDetailContext } from '../../hooks';

export default function TeamSettings() {
  const { controlTeamForm, isView } = useTeamDetailContext();

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-accent/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-accent/10" />

      <SectionHeader
        icon={<Settings size={18} />}
        title="Settings"
        subtitle="Team active status"
      />

      <Controller
        name="is_active"
        control={controlTeamForm}
        render={({ field }) => (
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => !isView && field.onChange(!field.value)}
              disabled={isView}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                field.value ? 'bg-ignite-primary' : 'bg-ignite-700'
              } ${isView ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  field.value ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-widest">
                {field.value ? 'Active' : 'Inactive'}
              </span>
              <p className="text-slate-400 text-[10px] mt-0.5">
                {field.value
                  ? 'Team will be shown on the public website'
                  : 'Team is hidden from the public website'}
              </p>
            </div>
          </div>
        )}
      />
    </div>
  );
}
