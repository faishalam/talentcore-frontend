import { useState } from 'react';
import { X, Users, Shield, ChevronRight } from 'lucide-react';
import { TTeams } from '@/services/games/types';
import TeamMembersModal from './teamMembersModal';

type GameTeamsModalProps = {
  open: boolean;
  gameName: string;
  teams: TTeams[];
  onClose: () => void;
};

export default function GameTeamsModal({ open, gameName, teams, onClose }: GameTeamsModalProps) {
  const [selectedTeam, setSelectedTeam] = useState<TTeams | null>(null);

  if (!open) return null;

  const handleClose = () => {
    setSelectedTeam(null);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={handleClose} />

        {/* Modal */}
        <div className="relative w-full max-w-lg bg-ignite-800 border border-ignite-700 shadow-2xl">
          <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-ignite-primary/20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-ignite-primary/20 pointer-events-none" />

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-ignite-700">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ignite-primary mb-1">
                Teams
              </p>
              <h3 className="text-sm font-bold text-white">{gameName}</h3>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-ignite-700 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-4 max-h-80 overflow-y-auto space-y-3">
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
                    <img src={team.logo_url} alt="" className="w-full h-full object-cover" />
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

          {/* Footer */}
          <div className="px-6 py-3 border-t border-ignite-700 flex justify-between items-center">
            <span className="text-[10px] text-slate-500">
              {teams.length} team{teams.length !== 1 ? 's' : ''}
            </span>
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 border border-ignite-700 hover:border-ignite-500 hover:text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      <TeamMembersModal
        open={!!selectedTeam}
        team={selectedTeam}
        onClose={() => setSelectedTeam(null)}
      />
    </>
  );
}
