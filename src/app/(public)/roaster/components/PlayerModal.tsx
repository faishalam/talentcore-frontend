'use client';

import { Gamepad2, Shield, Star, Trophy, Users, X } from 'lucide-react';
import { useRoasterPublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';
import Image from 'next/image';

export default function PlayerModal() {
  const { selectedPlayer, setSelectedPlayer } = useRoasterPublicContext();
  const { t } = useI18n();

  if (!selectedPlayer) return null;

  const teams = selectedPlayer.teams ?? [];
  const achievements = selectedPlayer.achievements ?? [];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ignite-900/90 backdrop-blur-sm"
        onClick={() => setSelectedPlayer(null)}
      ></div>
      <div className="relative bg-ignite-800 border border-ignite-700 w-full max-w-4xl overflow-hidden flex flex-col md:flex-row">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-ignite-accent/30 z-20"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-ignite-primary/30 z-20"></div>

        <button
          onClick={() => setSelectedPlayer(null)}
          className="absolute top-4 right-4 p-2 bg-ignite-900 border border-ignite-700 text-ignite-gray-400 hover:text-ignite-accent hover:border-ignite-accent/30 z-20 clip-corner transition-all"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="w-full md:w-2/5 h-[300px] md:h-auto relative flex-shrink-0">
          {}
          <Image
            src={selectedPlayer.photo_url}
            alt={selectedPlayer.ign}
            className="w-full h-full object-cover"
            width={600}
            height={750}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ignite-800/50 hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-ignite-800 to-transparent md:hidden"></div>
        </div>

        {/* Details */}
        <div className="p-8 md:p-10 w-full md:w-3/5 overflow-y-auto max-h-[65vh] md:max-h-[70vh]">
          <div className="mb-8">
            <h2 className="text-4xl font-black text-white uppercase mb-1 tracking-tight text-glow">
              {selectedPlayer.ign}
            </h2>
            <p className="text-ignite-gray-400 text-base font-medium">{selectedPlayer.fullname}</p>
          </div>

          {/* Bio */}
          {selectedPlayer.bio && (
            <div className="mb-8">
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-3">
                {t('roaster.bio')}
              </h4>
              <p className="text-ignite-gray-300 text-sm leading-relaxed">{selectedPlayer.bio}</p>
            </div>
          )}

          {/* Teams */}
          {teams.length > 0 && (
            <div className="mb-10">
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                <Users size={14} className="text-ignite-primary" />
                {teams.length > 1 ? t('roaster.teams') : t('roaster.team')} ({teams.length})
              </h4>
              <div className="space-y-3">
                {teams.map((team, idx) => (
                  <div
                    key={`${team.team_name}-${team.game}-${idx}`}
                    className="flex items-center gap-3 bg-ignite-900 border border-ignite-700 p-3 clip-corner"
                  >
                    {/* Team logo */}
                    <div className="w-12 h-12 bg-ignite-800 border border-ignite-primary/30 overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {team.team_logo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={team.team_logo_url}
                          alt={team.team_name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Users size={16} className="text-ignite-primary" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-black text-white truncate uppercase tracking-wide">
                          {team.team_name}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        {team.role && (
                          <span className="px-1.5 py-0.5 bg-ignite-primary/10 border border-ignite-primary/30 text-ignite-primary text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                            <Shield size={9} />
                            {team.role}
                          </span>
                        )}
                        {team.game && (
                          <span className="px-1.5 py-0.5 bg-ignite-accent/10 border border-ignite-accent/30 text-ignite-accent text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                            <Gamepad2 size={9} />
                            {team.game}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Game logo on the right */}
                    {team.game_photo_url && (
                      <div className="w-10 h-10 bg-ignite-800 border border-ignite-accent/30 overflow-hidden flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={team.game_photo_url}
                          alt={team.game}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                <Trophy size={14} className="text-ignite-accent" />
                {t('roaster.majorAchievements')}
              </h4>
              <ul className="space-y-3">
                {achievements.map((item, idx) => (
                  <li
                    key={`${item.title}-${idx}`}
                    className="flex items-start space-x-3 text-ignite-gray-100 text-sm"
                  >
                    <Star size={12} className="mt-1 text-ignite-primary shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-white">{item.title}</p>
                      {item.description && (
                        <p className="text-ignite-gray-400 text-xs mt-0.5">{item.description}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
