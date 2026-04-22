import { Plus, Trash2, Users, UserCircle2, Shield, Gamepad2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useTeamDetailContext } from '../../hooks';
import { Button } from '@mui/material';

export default function TeamRoster() {
  const {
    isView,
    formMembers,
    talentMap,
    setShowAssignTalentModal,
    onRemoveMember,
  } = useTeamDetailContext();

  // Group members by game_id for display
  const groupedByGame = formMembers.reduce(
    (acc, member) => {
      const key = member.game_id;
      if (!acc[key]) acc[key] = [];
      acc[key].push(member);
      return acc;
    },
    {} as Record<string, typeof formMembers>,
  );
  const gameIds = Object.keys(groupedByGame);

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

      <div className="flex items-start justify-between mb-6">
        <SectionHeader
          icon={<Users size={18} />}
          title="Roster Team"
          subtitle="Manage talents joining this team"
        />
        {!isView && (
          <Button
            type="button"
            variant="outlined"
            color="secondary"
            size="small"
            startIcon={<Plus size={14} />}
            onClick={() => setShowAssignTalentModal(true)}
          >
            Add Member
          </Button>
        )}
      </div>

      {formMembers.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-ignite-700">
          <Users size={24} className="mx-auto mb-2 text-slate-500" />
          <p className="text-slate-400 text-xs italic tracking-widest">
            Roster kosong — tambahkan talent ke team ini
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {gameIds.map((gameId) => {
            const members = groupedByGame[gameId];
            const gameName = members[0]?.game_name || 'Unknown Game';
            return (
              <div key={gameId}>
                {/* Game header */}
                <div className="flex items-center gap-2 mb-3">
                  <Gamepad2 size={13} className="text-ignite-primary" />
                  <span className="text-ignite-primary text-[11px] font-bold uppercase tracking-widest">
                    {gameName}
                  </span>
                  <span className="text-slate-500 text-[10px] tracking-widest">
                    ({members.length} member{members.length !== 1 ? 's' : ''})
                  </span>
                </div>

                <div className="space-y-2">
                  {members.map((member, index) => {
                    const talent = talentMap.get(member.talent_id);
                    return (
                      <div
                        key={`${member.talent_id}:${member.game_id}`}
                        className="flex items-center justify-between p-3 border border-ignite-700 bg-ignite-900/30 group hover:border-ignite-600 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500 text-[10px] w-5 text-center font-mono">
                            {index + 1}
                          </span>
                          {talent?.photo_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={talent.photo_url}
                              alt={talent.ign}
                              className="w-8 h-8 object-cover clip-corner flex-shrink-0"
                            />
                          ) : (
                            <div className="w-8 h-8 bg-ignite-700 clip-corner flex-shrink-0 flex items-center justify-center">
                              <UserCircle2 size={14} className="text-slate-400" />
                            </div>
                          )}
                          <div>
                            <span className="text-white text-xs font-bold uppercase tracking-widest">
                              {member.talent_name || talent?.ign || '-'}
                            </span>
                            {member.game_role_name && (
                              <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-ignite-primary text-[10px] uppercase tracking-widest flex items-center gap-1">
                                  <Shield size={9} />
                                  {member.game_role_name}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        {!isView && (
                          <button
                            type="button"
                            onClick={() => onRemoveMember(member.talent_id, member.game_id)}
                            className="p-1.5 text-slate-400 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                            title="Remove from roster"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {formMembers.length > 0 && (
        <p className="text-slate-500 text-[10px] mt-3 text-right uppercase tracking-widest">
          {formMembers.length} member{formMembers.length !== 1 ? 's' : ''} &middot; {gameIds.length}{' '}
          game{gameIds.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
