'use client';

import { BookOpen, Gamepad2, Users, X } from 'lucide-react';
import Image from 'next/image';
import useGamesPublicContext from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function GameModal() {
  const { selectedGame, setSelectedGame } = useGamesPublicContext();
  const { t } = useI18n();

  if (!selectedGame) return null;

  const teams = selectedGame.teams ?? [];
  const roles = selectedGame.game_roles ?? [];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ignite-900/90 backdrop-blur-sm"
        onClick={() => setSelectedGame(null)}
      />

      <div className="relative bg-ignite-800 border border-ignite-700 w-full max-w-4xl overflow-hidden flex flex-col md:flex-row">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-ignite-accent/30 z-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-ignite-primary/30 z-20 pointer-events-none" />

        {/* Close button */}
        <button
          onClick={() => setSelectedGame(null)}
          className="absolute top-4 right-4 p-2 bg-ignite-900 border border-ignite-700 text-ignite-gray-400 hover:text-ignite-accent hover:border-ignite-accent/30 z-20 clip-corner transition-all"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="w-full md:w-2/5 h-[260px] md:h-auto relative flex-shrink-0">
          <Image
            src={selectedGame.photo_url}
            alt={selectedGame.name}
            className="w-full h-full object-cover"
            width={600}
            height={750}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ignite-800/60 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-ignite-800 to-transparent md:hidden" />

          {/* HUD label */}
          <div className="absolute top-4 left-4 z-10">
            <span className="px-2 py-1 bg-ignite-900/80 border border-ignite-primary/30 text-ignite-primary text-[8px] font-black uppercase tracking-widest">
              {t('games.gameDivisionBadge')}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="p-8 md:p-10 w-full md:w-3/5 overflow-y-auto max-h-[40vh] md:max-h-[50vh]">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Gamepad2 size={14} className="text-ignite-primary" />
              <span className="text-ignite-primary text-[9px] font-black uppercase tracking-[0.25em]">
                {t('games.divisionPrefix')}
              </span>
            </div>
            <h2 className="text-4xl font-black text-white uppercase italic tracking-tight mb-1 text-glow">
              {selectedGame.name}
            </h2>
          </div>

          {/* Description */}
          {selectedGame.description && (
            <div className="mb-7">
              <p className="text-ignite-gray-300 text-sm leading-relaxed">
                {selectedGame.description}
              </p>
            </div>
          )}

          {/* Curriculum */}
          {selectedGame.relevance_curriculum && (
            <div className="mb-7">
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                <BookOpen size={13} className="text-ignite-secondary" />
                {t('games.curriculumFocus')}
              </h4>
              <p className="text-ignite-gray-400 text-sm leading-relaxed">
                {selectedGame.relevance_curriculum}
              </p>
            </div>
          )}

          {/* Roles */}
          {roles.length > 0 && (
            <div className="mb-7">
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                <Users size={13} className="text-ignite-accent" />
                {t('games.rolesWeTrain')} ({roles.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {roles.map((role, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-ignite-900 border border-ignite-700 text-[10px] text-ignite-gray-100 font-bold uppercase tracking-wider clip-corner hover:border-ignite-accent/30 transition-colors"
                  >
                    {role.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Teams */}
          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
              <Gamepad2 size={13} className="text-ignite-primary" />
              {t('games.activeTeams')} {teams.length > 0 && `(${teams.length})`}
            </h4>
            {teams.length > 0 ? (
              <div className="space-y-3">
                {teams.map((team, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-3 bg-ignite-900 border border-ignite-700 clip-corner hover:border-ignite-primary/30 transition-colors"
                  >
                    <div className="w-10 h-10 relative flex-shrink-0 border border-ignite-700 overflow-hidden">
                      <Image
                        src={team.team_logo_url}
                        alt={team.team_name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-white text-sm font-bold uppercase tracking-wide">
                      {team.team_name}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-ignite-gray-600 text-xs italic">{t('games.noTeamsRegistered')}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
