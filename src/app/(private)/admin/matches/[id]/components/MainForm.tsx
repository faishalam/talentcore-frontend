import { Save, Swords, Calendar, Users, Gamepad2, Trophy } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useMatchDetailContext } from '../hooks';
import CInput from '@/components/atoms/input';
import CAutoComplete from '@/components/atoms/auto-complete';
import CButton from '@/components/atoms/button';
import { CButtonOutline } from '@/components/atoms/button';
import { TTeams, TGameList } from '@/services/games/types';

const statusOptions = [
  {
    value: 'upcoming',
    label: 'Upcoming',
    color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
  },
  { value: 'live', label: 'Live', color: 'bg-red-500/10 text-red-400 border-red-500/30' },
  { value: 'past', label: 'Past', color: 'bg-green-500/10 text-green-400 border-green-500/30' },
] as const;

export default function MainForm() {
  const {
    isCreate,
    mode,
    handleSubmitMatchForm,
    setValueMatchForm,
    watchMatchForm,
    controlMatchForm,
    errorsMatchForm,
    onSubmitMatchForm,
    isLoadingCreateMatch,
    isLoadingUpdateMatch,
    teams,
    gameOptions,
    isLoadingGameOptions,
    fetchNextGamePage,
    hasNextGamePage,
    isFetchingNextGamePage,
    selectedGame,
    gameSearch,
    setGameSearch,
  } = useMatchDetailContext();
  const router = useRouter();

  const isSubmitting = isLoadingCreateMatch || isLoadingUpdateMatch;
  const selectedTeam = teams.find((t) => t.id === watchMatchForm('team_id')) ?? null;
  const isGameSelected = !!watchMatchForm('game_id');

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmitMatchForm(onSubmitMatchForm)} className="space-y-4">
        {/* Match Info */}
        <div className="relative bg-ignite-800 border border-ignite-700 p-8">
          <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
          <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-ignite-primary/10 border border-ignite-primary/20 flex items-center justify-center clip-corner flex-shrink-0">
              <Swords size={18} className="text-ignite-primary" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-widest">
                Informasi Match
              </h3>
              <p className="text-slate-400 text-xs mt-1">Detail pertandingan dan jadwal</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Controller
              name="title"
              control={controlMatchForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  value={field.value || ''}
                  inputClassName="bg-ignite-900/30"
                  label="Judul Match *"
                  placeholder="Contoh: Scrim Week 1, Grand Final MPL..."
                  error={!!errorsMatchForm.title}
                  helperText={errorsMatchForm.title?.message}
                  icon={<Swords size={14} />}
                />
              )}
            />
            <Controller
              name="opponent"
              control={controlMatchForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  value={field.value || ''}
                  inputClassName="bg-ignite-900/30"
                  label="Opponent *"
                  placeholder="Nama tim lawan"
                  error={!!errorsMatchForm.opponent}
                  helperText={errorsMatchForm.opponent?.message}
                  icon={<Users size={14} />}
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <Controller
              name="match_date"
              control={controlMatchForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  value={field.value || ''}
                  inputClassName="bg-ignite-900/30"
                  label="Tanggal & Waktu Match *"
                  placeholder="Select date and time"
                  type="datetime-local"
                  error={!!errorsMatchForm.match_date}
                  helperText={errorsMatchForm.match_date?.message}
                  icon={<Calendar size={14} />}
                />
              )}
            />
            {/* Status (only for create) */}
            {isCreate && (
              <div>
                <label className="text-xs font-medium text-white tracking-wide mb-4 block">
                  Status <span className="text-ignite-primary">*</span>
                </label>
                <div className="flex items-center gap-2">
                  {statusOptions
                    .filter((opt) => opt.value !== 'past' && opt.value !== 'live')
                    .map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setValueMatchForm('status', opt.value as 'upcoming' | 'live', {
                            shouldValidate: true,
                          })
                        }
                        className={`flex-1 px-4 py-3 text-[10px] font-black uppercase tracking-widest border transition-colors clip-corner ${
                          watchMatchForm('status') === opt.value
                            ? opt.color
                            : 'text-slate-400 border-ignite-700 hover:border-ignite-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                </div>
                {errorsMatchForm.status && (
                  <p className="mt-1 text-xs text-red-500">{errorsMatchForm.status.message}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Team & Game */}
        <div className="relative bg-ignite-800 border border-ignite-700 p-8">
          <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
          <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 bg-ignite-secondary/10 border border-ignite-secondary/20 flex items-center justify-center clip-corner flex-shrink-0">
              <Gamepad2 size={18} className="text-ignite-secondary" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-widest">
                Tim & Game
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Select team and game for this match
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Controller
              name="game_id"
              control={controlMatchForm}
              render={({ field }) => (
                <CAutoComplete<TGameList>
                  label="Game *"
                  placeholder="Search games..."
                  options={gameOptions}
                  getOptionLabel={(option) => option.name}
                  isOptionEqualToValue={(opt, val) => opt.id === val.id}
                  value={gameOptions.find((option) => option.id === field.value) ?? selectedGame}
                  onChange={(_, val) => {
                    field.onChange(val?.id ?? '');
                    setValueMatchForm('team_id', '', { shouldValidate: false });
                  }}
                  showClearButton
                  inputClassName="bg-ignite-900/30"
                  inputValue={gameSearch}
                  onInputChange={(_, val) => setGameSearch(val)}
                  error={!!errorsMatchForm.game_id}
                  helperText={errorsMatchForm.game_id?.message}
                  icon={<Gamepad2 size={14} />}
                  loading={isLoadingGameOptions || isFetchingNextGamePage}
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
            />
            <Controller
              name="team_id"
              control={controlMatchForm}
              render={({ field }) => (
                <CAutoComplete<TTeams>
                  label="Tim *"
                  showClearButton
                  inputClassName="bg-ignite-900/30"
                  placeholder={isGameSelected ? 'Select team...' : 'Select a game first'}
                  options={teams}
                  getOptionLabel={(option) => option.name}
                  isOptionEqualToValue={(opt, val) => opt.id === val.id}
                  value={teams.find((option) => option.id === field.value) ?? selectedTeam}
                  onChange={(_, val) => field.onChange(val?.id ?? '')}
                  error={!!errorsMatchForm.team_id}
                  helperText={errorsMatchForm.team_id?.message}
                  icon={<Users size={14} />}
                  disabled={!isGameSelected}
                />
              )}
            />
          </div>
        </div>

        {/* Score (visible when status is live for create, or always for edit) */}
        {(!isCreate || watchMatchForm('status') === 'live') && (
          <div className="relative bg-ignite-800 border border-ignite-700 p-8">
            <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-accent/10" />
            <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-accent/10" />

            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-ignite-accent/10 border border-ignite-accent/20 flex items-center justify-center clip-corner flex-shrink-0">
                <Trophy size={18} className="text-ignite-accent" />
              </div>
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-widest">Skor</h3>
                <p className="text-slate-400 text-xs mt-1">Masukkan skor pertandingan</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Controller
                name="score_us"
                control={controlMatchForm}
                render={({ field }) => (
                  <CInput
                    {...field}
                    inputClassName="bg-ignite-900/30"
                    label="Skor Tim *"
                    placeholder="0"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      let value = e.target.value;
                      value = value.replace(/[^0-9]/g, '');
                      field.onChange(value === '' ? null : Number(value));
                    }}
                    error={!!errorsMatchForm.score_us}
                    helperText={errorsMatchForm.score_us?.message}
                  />
                )}
              />
              <Controller
                name="score_opponent"
                control={controlMatchForm}
                render={({ field }) => (
                  <CInput
                    inputClassName="bg-ignite-900/30"
                    label="Skor Opponent *"
                    placeholder="0"
                    value={field.value ?? ''}
                    onChange={(e) => {
                      let value = e.target.value;
                      value = value.replace(/[^0-9]/g, '');
                      field.onChange(value === '' ? null : Number(value));
                    }}
                    error={!!errorsMatchForm.score_opponent}
                    helperText={errorsMatchForm.score_opponent?.message}
                  />
                )}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
          <CButtonOutline onClick={() => router.push('/admin/matches')}>Cancel</CButtonOutline>
          <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
            <Save size={18} />
            <span>{mode === 'update' ? 'Update Match' : 'Save Match'}</span>
          </CButton>
        </div>
      </form>
    </div>
  );
}
