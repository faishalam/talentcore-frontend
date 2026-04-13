'use client';

import { Eye } from 'lucide-react';
import { useRoasterPublicContext } from '../hooks';

export default function PlayerCard() {
  const { talentDataList, setSelectedPlayer } = useRoasterPublicContext();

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
            className={`reveal ${['delay-100', 'delay-200', 'delay-300', 'delay-400'][idx % 4]} group relative bg-[#1C1C1C] border border-[#2A2A2A] overflow-hidden cursor-pointer hover:border-[#FF6B00]/40 transition-all hover-lift`}
          >
            {/* Corner decorations */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#FF6B00]/20 z-10 group-hover:border-[#F5E600]/40 transition-colors"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#FF6B00]/20 z-10 group-hover:border-[#F5E600]/40 transition-colors"></div>

            <div className="aspect-[4/5] overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={player.photo_url}
                alt={player.ign}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-70 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent"></div>

              {roleName && (
                <div className="absolute top-3 left-3 z-10">
                  <div className="px-2 py-1 bg-[#0A0A0A]/80 border border-[#FF6B00]/30 text-[#FF6B00] text-[8px] font-black uppercase tracking-widest">
                    {roleName}
                  </div>
                </div>
              )}
              {gameName && (
                <div className="absolute top-3 right-3 z-10">
                  <div className="px-2 py-1 bg-[#0A0A0A]/80 border border-[#F5E600]/20 text-[#F5E600] text-[8px] font-black uppercase tracking-widest">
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
                  <p className="text-[#666] text-xs font-medium">{player.fullname}</p>
                </div>
                <div className="flex gap-3">
                  <div className="text-right">
                    <span className="text-[7px] text-[#666] font-black uppercase tracking-widest block">
                      KDA
                    </span>
                    <span className="text-sm font-black text-[#F5E600]">{player.kda}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[7px] text-[#666] font-black uppercase tracking-widest block">
                      WR
                    </span>
                    <span className="text-sm font-black text-[#F5E600]">{player.winrate}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#2A2A2A] flex items-center justify-between">
                <span className="text-[8px] text-[#666] font-black uppercase tracking-widest">
                  {player.total_match} matches played
                </span>
                <div className="flex items-center text-[#FF6B00] text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye size={10} className="mr-1" />
                  Profile
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
