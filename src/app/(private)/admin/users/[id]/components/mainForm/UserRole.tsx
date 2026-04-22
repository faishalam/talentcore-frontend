import { Shield } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import { useUserDetailContext } from '../../hooks';

const ROLE_OPTIONS = [
  { value: 'admin', label: 'Admin', desc: 'Akses penuh ke seluruh fitur CMS' },
  { value: 'editor', label: 'Editor', desc: 'Mengelola konten tanpa akses user management' },
];

export default function UserRole() {
  const { controlUserForm, errorsUserForm, mode } = useUserDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

      <SectionHeader
        icon={<Shield size={18} />}
        title="Hak Akses"
        subtitle="Set user role within the CMS"
      />

      <Controller
        name="role"
        control={controlUserForm}
        render={({ field }) => (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ROLE_OPTIONS.map((opt) => {
              const selected = field.value === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={isView}
                  onClick={() => !isView && field.onChange(opt.value)}
                  className={`relative text-left p-4 border transition-colors clip-corner
                    ${
                      selected
                        ? 'border-ignite-primary/40 bg-ignite-primary/5'
                        : 'border-slate-600/40 bg-slate-700/10 hover:border-slate-500/60'
                    }
                    ${isView ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Shield
                      size={14}
                      className={selected ? 'text-ignite-primary' : 'text-slate-400'}
                    />
                    <span
                      className={`text-xs font-black uppercase tracking-widest ${
                        selected ? 'text-ignite-primary' : 'text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        )}
      />
      {errorsUserForm.role && (
        <p className="mt-2 text-xs text-ignite-primary">{errorsUserForm.role.message}</p>
      )}
    </div>
  );
}
