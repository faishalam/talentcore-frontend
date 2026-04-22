import { Gamepad2, User, Users, Shield, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import useTalentDetailContext from '../../hooks';
import { Controller } from 'react-hook-form';

export default function IdentityInfo() {
  const { errorsTalentForm, controlTalentForm, mode, dataTalentById } = useTalentDetailContext();
  const isView = mode === 'view';
  const teamMembers = dataTalentById?.team_members ?? [];
  return (
    <>
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
        <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

        <SectionHeader
          icon={<User size={18} />}
          title="Identitas Talent"
          subtitle="Informasi dasar dan akun user yang terhubung"
        />

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Controller
              name="fullname"
              control={controlTalentForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  inputClassName="bg-ignite-900/30"
                  label="Fullname *"
                  placeholder="Nama lengkap talent"
                  error={!!errorsTalentForm.fullname}
                  helperText={errorsTalentForm.fullname?.message}
                  icon={<User size={14} />}
                  disabled={isView}
                />
              )}
            />

            <Controller
              name="ign"
              control={controlTalentForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  inputClassName="bg-ignite-900/30"
                  label="IGN (In-Game Name) *"
                  placeholder="Nama dalam game"
                  error={!!errorsTalentForm.ign}
                  helperText={errorsTalentForm.ign?.message}
                  icon={<Gamepad2 size={14} />}
                  disabled={isView}
                />
              )}
            />
          </div>

          {/* Team Members */}
          {teamMembers.length > 0 && (
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-3">
                <Users size={14} className="text-ignite-secondary" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ignite-secondary">
                  Team Membership
                </span>
                <span className="text-[10px] text-slate-500 ml-auto">
                  {teamMembers.length} tim
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {teamMembers.map((tm) => (
                  <div
                    key={tm.id}
                    className="flex items-center gap-3 p-3 bg-ignite-900/40 border border-ignite-700/50 group hover:border-ignite-secondary/30 transition-colors"
                  >
                    <div className="flex-shrink-0 w-9 h-9 bg-ignite-800 border border-ignite-700 flex items-center justify-center clip-corner">
                      <Shield size={14} className="text-ignite-secondary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">
                        {tm.team_name}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-ignite-primary font-semibold tracking-wide">
                          {tm.game_name}
                        </span>
                        <span className="text-[10px] text-slate-600">&#8226;</span>
                        <span className="text-[10px] text-slate-400">
                          {tm.game_role?.name ?? '-'}
                        </span>
                      </div>
                    </div>
                    <div className="flex-shrink-0 flex items-center gap-1 text-slate-500">
                      <Calendar size={10} />
                      <span className="text-[9px] tracking-wide">
                        {tm.joined_at
                          ? new Date(tm.joined_at).toLocaleDateString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : '-'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
