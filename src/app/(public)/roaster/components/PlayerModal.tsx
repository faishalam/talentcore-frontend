'use client';

import { Crosshair, Shield, Star, Trophy, X } from 'lucide-react';
import { useRoasterPublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function PlayerModal() {
  const { selectedPlayer, setSelectedPlayer } = useRoasterPublicContext();
  const { t } = useI18n();

  if (!selectedPlayer) return null;

  const firstTeamMember = selectedPlayer.team_members?.[0];
  const gameName = firstTeamMember?.game_name;
  const roleName = firstTeamMember?.game_role?.name;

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selectedPlayer.photo_url}
            alt={selectedPlayer.ign}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ignite-800/50 hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-ignite-800 to-transparent md:hidden"></div>
        </div>

        {/* Details */}
        <div className="p-8 md:p-10 w-full md:w-3/5 overflow-y-auto max-h-[65vh] md:max-h-none">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              {gameName && (
                <span className="px-2 py-1 bg-ignite-primary/10 border border-ignite-primary/20 text-ignite-primary text-[9px] font-black uppercase tracking-widest">
                  {gameName}
                </span>
              )}
              {roleName && (
                <span className="px-2 py-1 bg-ignite-accent/10 border border-ignite-accent/20 text-ignite-accent text-[9px] font-black uppercase tracking-widest">
                  {roleName}
                </span>
              )}
            </div>
            <h2 className="text-4xl font-black text-white uppercase mb-1 tracking-tight text-glow">
              {selectedPlayer.ign}
            </h2>
            <p className="text-ignite-gray-400 text-base font-medium">{selectedPlayer.fullname}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-10">
            {[
              {
                label: t('roaster.kdaRatio'),
                value: selectedPlayer.kda,
                icon: <Crosshair size={14} />,
              },
              {
                label: t('roaster.winRate'),
                value: `${selectedPlayer.winrate}%`,
                icon: <Shield size={14} />,
              },
              {
                label: t('roaster.totalGames'),
                value: selectedPlayer.total_match.toString(),
                icon: <Trophy size={14} />,
              },
            ].map((stat, idx) => (
              <div key={idx} className="bg-ignite-900 border border-ignite-700 p-4 clip-corner">
                <div className="flex items-center gap-1.5 mb-2 text-ignite-primary">
                  {stat.icon}
                  <span className="text-[8px] uppercase font-black tracking-widest">
                    {stat.label}
                  </span>
                </div>
                <p className="text-2xl font-black text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          {selectedPlayer.achievements && selectedPlayer.achievements.length > 0 && (
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                <Trophy size={14} className="text-ignite-accent" />
                {t('roaster.majorAchievements')}
              </h4>
              <ul className="space-y-3">
                {selectedPlayer.achievements.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start space-x-3 text-ignite-gray-100 text-sm"
                  >
                    <Star size={12} className="mt-1 text-ignite-primary shrink-0" />
                    <span>{item.title}</span>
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
