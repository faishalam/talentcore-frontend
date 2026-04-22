'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  X,
  Search,
  UserCircle2,
  Shield,
  Check,
  Users,
  Gamepad2,
} from 'lucide-react';
import { useTeamDetailContext } from '../hooks';
import { TTeamMember } from '../validator';
import CAutoComplete from '@/components/atoms/auto-complete';
import TablePagination from '@/components/molecules/pagination';

export default function AssignTalentModal() {
  const {
    showAssignTalentModal,
    setShowAssignTalentModal,
    talentSearch,
    setTalentSearch,
    dataTalentList,
    isLoadingTalentList,
    talentPage,
    setTalentPage,
    formMembers,
    onAddMembers,
    // Game infinite scroll
    gameOptions,
    isLoadingGameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    gameSearch,
    setGameSearch,
  } = useTeamDetailContext();

  // If members already exist, the game is locked (1 team = 1 game)
  const lockedGameId = formMembers.length > 0 ? formMembers[0].game_id : null;
  const lockedGameName = formMembers.length > 0 ? formMembers[0].game_name : null;

  const [selectedGameId, setSelectedGameId] = useState('');
  const [selections, setSelections] = useState<TTeamMember[]>([]);

  // Auto-select locked game when modal opens
  useEffect(() => {
    if (showAssignTalentModal && lockedGameId) {
      setSelectedGameId(lockedGameId);
    }
  }, [showAssignTalentModal, lockedGameId]);

  // Roles for the selected game (from gameOptions which carry full TGameList data)
  const gameRoles = useMemo(() => {
    if (!selectedGameId) return [];
    const game = gameOptions.find((g) => g.id === selectedGameId);
    return game?.game_roles ?? [];
  }, [selectedGameId, gameOptions]);

  // Options for role CAutoComplete
  const roleOptions = useMemo(
    () => gameRoles.map((r) => ({ name: r.name, value: r.id })),
    [gameRoles],
  );

  // Reset everything when modal opens/closes
  useEffect(() => {
    if (!showAssignTalentModal) {
      setSelectedGameId('');
      setSelections([]);
    }
  }, [showAssignTalentModal]);

  // Reset selections & talent page when game changes
  useEffect(() => {
    setSelections([]);
    setTalentPage(1);
    setTalentSearch('');
  }, [selectedGameId]);

  // Reset talent page when search changes
  useEffect(() => {
    setTalentPage(1);
  }, [talentSearch]);

  const talents = dataTalentList?.data ?? [];

  // Filter out talents already assigned to the same game in form
  const existingKeys = useMemo(
    () => new Set(formMembers.map((m) => `${m.talent_id}:${m.game_id}`)),
    [formMembers],
  );
  const availableTalents = useMemo(
    () =>
      selectedGameId
        ? talents.filter((t) => !existingKeys.has(`${t.id}:${selectedGameId}`))
        : [],
    [talents, existingKeys, selectedGameId],
  );

  const isSelected = (talentId: string) =>
    selections.some((s) => s.talent_id === talentId);

  const getSelectedRole = (talentId: string) =>
    selections.find((s) => s.talent_id === talentId)?.game_role_id ?? '';

  const toggleTalent = (talentId: string) => {
    const talent = talents.find((t) => t.id === talentId);
    const gameName = gameOptions.find((o) => o.id === selectedGameId)?.name ?? '';
    setSelections((prev) =>
      prev.some((s) => s.talent_id === talentId)
        ? prev.filter((s) => s.talent_id !== talentId)
        : [
            ...prev,
            {
              talent_id: talentId,
              game_id: selectedGameId,
              game_role_id: '',
              talent_name: talent?.ign ?? '',
              game_name: gameName,
              game_role_name: '',
            },
          ],
    );
  };

  const setRole = (talentId: string, roleId: string) => {
    const roleName = roleOptions.find((o) => o.value === roleId)?.name ?? '';
    setSelections((prev) =>
      prev.map((s) =>
        s.talent_id === talentId
          ? { ...s, game_role_id: roleId, game_role_name: roleName }
          : s,
      ),
    );
  };

  const isValid =
    selections.length > 0 &&
    !!selectedGameId &&
    selections.every((s) => s.game_role_id !== '');

  const handleConfirm = () => {
    if (!isValid) return;
    onAddMembers(selections);
    setSelections([]);
    setSelectedGameId('');
  };

  const handleClose = () => {
    setShowAssignTalentModal(false);
    setSelections([]);
    setSelectedGameId('');
    setTalentSearch('');
    setGameSearch('');
  };

  if (!showAssignTalentModal) return null;

  // Game autocomplete selected value
  const selectedGameOption = gameOptions.find((o) => o.id === selectedGameId) ?? null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[85vh] mx-4 bg-ignite-800 border border-ignite-700 flex flex-col">
        {/* Corner accents */}
        <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-ignite-secondary/20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-ignite-secondary/20 pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-ignite-700">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 bg-ignite-secondary" />
              <h3 className="text-sm font-black text-white uppercase tracking-widest">
                Add Member to Roster
              </h3>
            </div>
            <p className="text-[10px] text-slate-400 tracking-widest">
              Select a game, then specify talent and role
            </p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Game Selector — locked if members exist, otherwise infinite scroll */}
        <div className="p-4 border-b border-ignite-700/50">
          {lockedGameId ? (
            <div>
              <label className="text-[10px] text-slate-400 uppercase tracking-widest mb-1.5 block">
                Game
              </label>
              <div className="flex items-center gap-2 bg-ignite-900/50 border border-ignite-700 px-4 py-3">
                <Gamepad2 size={14} className="text-ignite-primary flex-shrink-0" />
                <span className="text-white text-xs font-bold uppercase tracking-widest">
                  {lockedGameName || 'Game terpilih'}
                </span>
                <span className="ml-auto text-[10px] text-slate-500 uppercase tracking-widest">
                  Terkunci
                </span>
              </div>
            </div>
          ) : (
            <CAutoComplete
              options={gameOptions}
              showClearButton
              value={selectedGameOption}
              inputClassName="bg-ignite-900/50"
              onChange={(_e, option) => setSelectedGameId(option?.id ?? '')}
              onInputChange={(_e, val, reason) => {
                if (reason === 'input') setGameSearch(val);
              }}
              onClear={() => setSelectedGameId('')}
              loading={isLoadingGameOptions}
              label="Game"
              variant="dropdown"
              icon={<Gamepad2 size={14} />}
              getOptionLabel={(option) => option.name}
              isOptionEqualToValue={(a, b) => a.id === b.id}
              placeholder="Select game..."
              ListboxProps={{
                onScroll: (e) => {
                  const target = e.currentTarget;
                  if (
                    target.scrollTop + target.clientHeight >= target.scrollHeight - 10 &&
                    hasNextGamePage &&
                    !isFetchingNextGamePage
                  ) {
                    fetchNextGamePage();
                  }
                },
              }}
            />
          )}
        </div>

        {/* Search (only visible when game selected) */}
        {selectedGameId && (
          <div className="p-4 border-b border-ignite-700/50">
            <div className="relative">
              <div className="absolute top-1/2 left-4 -translate-y-1/2 pointer-events-none text-slate-500">
                <Search size={14} />
              </div>
              <input
                type="text"
                placeholder="Search by IGN or talent name..."
                value={talentSearch}
                onChange={(e) => setTalentSearch(e.target.value)}
                className="w-full bg-ignite-900/50 border border-ignite-700 text-white text-xs tracking-widest pl-10 pr-4 py-3 outline-none focus:border-ignite-primary/50 transition-colors clip-corner"
              />
            </div>
          </div>
        )}

        {/* Talent List */}
        <div className="flex-1 overflow-y-auto min-h-0 p-4 space-y-1">
          {!selectedGameId ? (
            <div className="text-center py-10">
              <Gamepad2 size={24} className="mx-auto mb-2 text-slate-500" />
              <p className="text-slate-400 text-xs uppercase tracking-widest">
                Select a game first
              </p>
            </div>
          ) : isLoadingTalentList ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-14 bg-ignite-900/50 animate-pulse" />
              ))}
            </div>
          ) : availableTalents.length === 0 ? (
            <div className="text-center py-10">
              <Users size={24} className="mx-auto mb-2 text-slate-500" />
              <p className="text-slate-400 text-xs italic tracking-widest">
                {talents.length > 0
                  ? 'Semua talent sudah ada di roster untuk game ini'
                  : 'No talents found'}
              </p>
            </div>
          ) : (
            availableTalents.map((talent) => {
              const checked = isSelected(talent.id);
              const roleValue = getSelectedRole(talent.id);
              return (
                <div
                  key={talent.id}
                  className={`flex items-center gap-3 p-3 border transition-colors cursor-pointer ${
                    checked
                      ? 'border-ignite-secondary/40 bg-ignite-secondary/5'
                      : 'border-ignite-700/50 bg-ignite-900/20 hover:border-ignite-600'
                  }`}
                  onClick={() => toggleTalent(talent.id)}
                >
                  {/* Checkbox */}
                  <div
                    className={`w-5 h-5 border flex-shrink-0 flex items-center justify-center transition-colors ${
                      checked
                        ? 'bg-ignite-secondary border-ignite-secondary'
                        : 'border-ignite-600 bg-ignite-800'
                    }`}
                  >
                    {checked && <Check size={12} className="text-ignite-bg" />}
                  </div>

                  {/* Avatar */}
                  {talent.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={talent.photo_url}
                      alt={talent.ign}
                      className="w-9 h-9 object-cover clip-corner flex-shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 bg-ignite-700 clip-corner flex-shrink-0 flex items-center justify-center">
                      <UserCircle2 size={16} className="text-slate-400" />
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-bold uppercase tracking-widest truncate">
                      {talent.ign}
                    </p>
                    {talent.fullname && (
                      <p className="text-slate-400 text-[10px] truncate">
                        {talent.fullname}
                      </p>
                    )}
                  </div>

                  {/* Role Selector (visible when checked) */}
                  {checked && (
                    <div
                      className="flex-shrink-0 w-44"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CAutoComplete
                        options={roleOptions}
                        value={roleOptions.find((o) => o.value === roleValue) ?? null}
                        inputClassName="bg-ignite-800"
                        onChange={(_e, option) => setRole(talent.id, option?.value ?? '')}
                        variant="dropdown"
                        icon={<Shield size={12} />}
                        getOptionLabel={(option) => option.name}
                        isOptionEqualToValue={(a, b) => a.value === b.value}
                        placeholder="Select role"
                        error={!roleValue}
                      />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Talent Pagination */}
        {selectedGameId && (dataTalentList?.meta?.total_pages ?? 1) > 1 && (
          <TablePagination
            meta={dataTalentList?.meta}
            onPageChange={(page) => setTalentPage(page)}
            onLimitChange={() => {}}
          />
        )}

        {/* Footer */}
        <div className="p-4 border-t border-ignite-700 flex items-center justify-between">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">
            {selections.length > 0 ? (
              <>
                <span className="text-ignite-secondary font-bold">
                  {selections.length}
                </span>{' '}
                talent dipilih
                {selections.some((s) => !s.game_role_id) && (
                  <span className="text-red-400 ml-2">
                    — pilih role untuk semua
                  </span>
                )}
              </>
            ) : selectedGameId ? (
              'Select a talent to add'
            ) : (
              'Select a game first'
            )}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="text-xs font-bold text-slate-400 uppercase tracking-widest border border-ignite-700 px-4 py-2 hover:text-white hover:border-ignite-600 transition-colors clip-corner"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!isValid}
              onClick={handleConfirm}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-ignite-primary to-ignite-secondary text-ignite-bg px-4 py-2 disabled:opacity-50 clip-corner"
            >
              <Check size={14} />
              <span>
                Add{' '}
                {selections.length > 0 ? `${selections.length} ` : ''}
                Member
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
