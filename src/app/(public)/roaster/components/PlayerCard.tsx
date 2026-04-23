'use client';

import { Eye } from 'lucide-react';
import { useRoasterPublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function PlayerCard() {
  const { talentDataList, setSelectedPlayer } = useRoasterPublicContext();
  const { t } = useI18n();

  return (
    <>
      {talentDataList?.data?.map((player, idx) => {
        const firstTeamMember = player.team_members?.[0];
        const gameName = firstTeamMember?.team?.game?.name;
        const roleName = firstTeamMember?.game_role?.name;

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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={player.photo_url}
                alt={player.ign}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-70 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ignite-900 via-ignite-900/30 to-transparent"></div>

              {roleName && (
                <div className="absolute top-3 left-3 z-10">
                  <div className="px-2 py-1 bg-ignite-900/80 border border-ignite-primary/30 text-ignite-primary text-[8px] font-black uppercase tracking-widest">
                    {roleName}
                  </div>
                </div>
              )}
              {gameName && (
                <div className="absolute top-3 right-3 z-10">
                  <div className="px-2 py-1 bg-ignite-900/80 border border-ignite-accent/20 text-ignite-accent text-[8px] font-black uppercase tracking-widest">
                    {gameName}
                  </div>
                </div>
              )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight leading-none mb-1 text-glow">
                    {player.ign}
                  </h3>
                  <p className="text-ignite-gray-600 text-xs font-medium">{player.fullname}</p>
                </div>
                <div className="flex gap-3">
                  <div className="text-right">
                    <span className="text-[7px] text-ignite-gray-600 font-black uppercase tracking-widest block">
                      {t('roaster.kda')}
                    </span>
                    <span className="text-sm font-black text-ignite-accent">{player.kda}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[7px] text-ignite-gray-600 font-black uppercase tracking-widest block">
                      {t('roaster.wr')}
                    </span>
                    <span className="text-sm font-black text-ignite-accent">{player.winrate}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-ignite-700 flex items-center justify-between">
                <span className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest">
                  {player.total_match} {t('roaster.matchesPlayed')}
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
