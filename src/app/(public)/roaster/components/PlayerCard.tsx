'use client';

import { Eye, Users } from 'lucide-react';
import { useRoasterPublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';
import Image from 'next/image';

export default function PlayerCard() {
  const { talentDataList, setSelectedPlayer } = useRoasterPublicContext();
  const { t } = useI18n();

  return (
    <>
      {talentDataList?.data?.map((player, idx) => {
        const teams = player.teams ?? [];
        const extraTeamsCount = Math.max(teams.length - 1, 0);

        return (
          <div
            key={player.id}
            onClick={() => setSelectedPlayer(player)}
            className={`reveal ${['delay-100', 'delay-200', 'delay-300', 'delay-400'][idx % 4]} group relative bg-ignite-800 border border-ignite-700 overflow-hidden cursor-pointer hover:border-ignite-primary/40 transition-all hover-lift`}
          >
            {/* Corner decorations */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-ignite-primary/20 z-10 group-hover:border-ignite-accent/40 transition-colors"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-ignite-primary/20 z-10 group-hover:border-ignite-accent/40 transition-colors"></div>

            <div className="aspect-[4/5] overflow-hidden relative">
              {}
              <Image
                src={player.photo_url}
                alt={player.ign}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-70 group-hover:opacity-90"
                width={600}
                height={750}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ignite-900 via-ignite-900/30 to-transparent"></div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex justify-between items-end gap-3">
                <div className="min-w-0">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight leading-none mb-1 text-glow truncate">
                    {player.ign}
                  </h3>
                  <p className="text-ignite-gray-600 text-xs font-medium truncate">
                    {player.fullname}
                  </p>
                </div>

                {teams.length > 0 && (
                  <div className="flex flex-col items-end shrink-0">
                    {teams.map((team, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest mt-1 max-w-[80px] truncate"
                      >
                        {team.team_name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-3 pt-3 border-t border-ignite-700 flex items-center justify-between">
                <span className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest flex items-center gap-1">
                  <Users size={10} />
                  {teams.length} {teams.length > 1 ? t('roaster.teams') : t('roaster.team')}
                  {extraTeamsCount > 0 && (
                    <span className="text-ignite-accent">&nbsp;+{extraTeamsCount}</span>
                  )}
                </span>
                <div className="flex items-center text-ignite-primary text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye size={10} className="mr-1" />
                  {t('roaster.profile')}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
