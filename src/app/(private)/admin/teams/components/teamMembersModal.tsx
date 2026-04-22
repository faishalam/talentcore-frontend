import { X, User, Shield, Gamepad2, Calendar } from 'lucide-react';
import { TTeamMember } from '@/services/teams/types';

type TeamMembersModalProps = {
  open: boolean;
  teamName: string;
  members: TTeamMember[];
  onClose: () => void;
};

export default function TeamMembersModal({
  open,
  teamName,
  members,
  onClose,
}: TeamMembersModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-ignite-800 border border-ignite-700 shadow-2xl">
        <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-ignite-secondary/20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-ignite-secondary/20 pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-ignite-700">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ignite-secondary mb-1">
              Team Members
            </p>
            <h3 className="text-sm font-bold text-white">{teamName}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-ignite-700 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-4 max-h-80 overflow-y-auto space-y-3">
          {members.length === 0 ? (
            <div className="text-center py-8">
              <User size={20} className="mx-auto mb-2 text-slate-500" />
              <p className="text-slate-400 text-[10px] italic tracking-widest">
                No members in this team yet
              </p>
            </div>
          ) : (
            members.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 p-3 bg-ignite-900/40 border border-ignite-700/50"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-ignite-800 border border-ignite-700 flex items-center justify-center clip-corner">
                  <User size={16} className="text-ignite-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white truncate">{member.talent_name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Shield size={10} className="text-ignite-secondary flex-shrink-0" />
                    <span className="text-[10px] text-ignite-secondary font-semibold tracking-wide">
                      {member.game_role_name || '-'}
                    </span>
                    {member.talent_fullname &&
                      member.talent_fullname !== member.talent_name && (
                        <>
                          <span className="text-[10px] text-slate-600">&#8226;</span>
                          <span className="text-[10px] text-slate-400 truncate">
                            {member.talent_fullname}
                          </span>
                        </>
                      )}
                  </div>
                </div>
                {member.joined_at && (
                  <div className="flex-shrink-0 flex items-center gap-1 text-slate-500">
                    <Calendar size={10} />
                    <span className="text-[9px] tracking-wide">
                      {new Date(member.joined_at).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-ignite-700 flex justify-between items-center">
          <span className="text-[10px] text-slate-500">
            {members.length} member{members.length !== 1 ? 's' : ''}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 border border-ignite-700 hover:border-ignite-500 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
