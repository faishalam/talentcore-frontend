import { useState } from 'react';
import { Gamepad2, Camera, Users, Shield, ChevronRight } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useGameDetailContext } from '../../hooks';
import { TTeams } from '@/services/games/types';
import TeamMembersModal from '@/app/(private)/admin/games/components/teamMembersModal';

export default function GameInfo() {
  const { controlGameForm, errorsGameForm, watchGameForm, mode, dataGameById } =
    useGameDetailContext();
  const isView = mode === 'view';
  const teams = dataGameById?.teams ?? [];
  const [selectedTeam, setSelectedTeam] = useState<TTeams | null>(null);

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

      <SectionHeader
        icon={<Gamepad2 size={18} />}
        title="Informasi Game"
        subtitle="Nama game dan foto profil"
      />

      <div className="space-y-6">
        <Controller
          name="name"
          control={controlGameForm}
          render={({ field }) => (
            <CInput
              {...field}
              inputClassName="bg-ignite-900/30"
              label="Nama Game *"
              placeholder="Masukkan nama game"
              error={!!errorsGameForm.name}
              helperText={errorsGameForm.name?.message}
              icon={<Gamepad2 size={14} />}
              disabled={isView}
            />
          )}
        />

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <Controller
              name="photo_url"
              control={controlGameForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  value={field.value ?? ''}
                  inputClassName="bg-ignite-900/30"
                  label="Photo URL"
                  placeholder="https://example.com/game-logo.jpg"
                  error={!!errorsGameForm.photo_url}
                  helperText={errorsGameForm.photo_url?.message}
                  icon={<Camera size={14} />}
                  disabled={isView}
                />
              )}
            />
          </div>
          {watchGameForm('photo_url') && !errorsGameForm.photo_url && (
            <div className="w-28 h-28 flex-shrink-0 bg-ignite-900 border border-ignite-700 clip-corner overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={watchGameForm('photo_url')}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}
        </div>

        {isView && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users size={14} className="text-ignite-primary" />
              <span className="text-xs font-bold text-white uppercase tracking-widest">
                Teams ({teams.length})
              </span>
            </div>
            {teams.length === 0 ? (
              <div className="text-center py-6 border border-dashed border-ignite-700">
                <Users size={18} className="mx-auto mb-2 text-slate-500" />
                <p className="text-slate-400 text-[10px] italic tracking-widest">
                  No teams for this game yet
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {teams.map((team) => (
                  <button
                    type="button"
                    key={team.id}
                    onClick={() => setSelectedTeam(team)}
                    className="w-full flex items-center gap-3 p-3 bg-ignite-900/40 border border-ignite-700/50 hover:border-ignite-primary/30 hover:bg-ignite-900/60 transition-colors cursor-pointer text-left group"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-ignite-800 border border-ignite-700 flex items-center justify-center clip-corner overflow-hidden">
                      {team.logo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={team.logo_url}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Users size={16} className="text-ignite-primary" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">{team.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Shield size={10} className="text-ignite-secondary flex-shrink-0" />
                        <span className="text-[10px] text-ignite-secondary font-semibold tracking-wide">
                          {team.team_members?.length ?? 0} member
                        </span>
                        {team.description && (
                          <>
                            <span className="text-[10px] text-slate-600">&#8226;</span>
                            <span className="text-[10px] text-slate-400 truncate">
                              {team.description}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <ChevronRight
                      size={14}
                      className="text-slate-600 group-hover:text-ignite-primary transition-colors flex-shrink-0"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <TeamMembersModal
        open={!!selectedTeam}
        team={selectedTeam}
        onClose={() => setSelectedTeam(null)}
      />
    </div>
  );
}
