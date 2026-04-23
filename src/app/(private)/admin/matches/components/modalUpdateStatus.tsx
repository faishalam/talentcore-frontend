'use client';

import { useEffect, useState } from 'react';
import { Swords, X, Loader2, Play, CheckCircle2, Radio } from 'lucide-react';
import CInput from '@/components/atoms/input';
import CButton from '@/components/atoms/button';
import { CButtonOutline } from '@/components/atoms/button';
import { TMatchList } from '@/services/matches/types';

type MatchControlAction = 'set-live' | 'update-score' | 'end-match' | null;

type ModalMatchControlProps = {
  isOpen: boolean;
  match: TMatchList | null;
  isLoading: boolean;
  pendingAction: MatchControlAction;
  onSetLive: (id: string) => void;
  onUpdateScore: (id: string, score_us: number, score_opponent: number) => void;
  onEndMatch: (id: string, score_us: number, score_opponent: number) => void;
  onClose: () => void;
};

export default function ModalMatchControl({
  isOpen,
  match,
  isLoading,
  pendingAction,
  onSetLive,
  onUpdateScore,
  onEndMatch,
  onClose,
}: ModalMatchControlProps) {
  const [scoreUs, setScoreUs] = useState<number | null>(null);
  const [scoreOpponent, setScoreOpponent] = useState<number | null>(null);
  const [errors, setErrors] = useState<{ score_us?: string; score_opponent?: string }>({});

  // Sync score inputs when match data refreshes (e.g. after score update)
  useEffect(() => {
    if (match) {
      setScoreUs(match.score_us ?? null);
      setScoreOpponent(match.score_opponent ?? null);
      setErrors({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match?.score_us, match?.score_opponent, match?.status]);

  if (!isOpen || !match) return null;

  const isUpcoming = match.status === 'upcoming';
  const isLive = match.status === 'live';

  const validateScores = () => {
    const newErrors: { score_us?: string; score_opponent?: string } = {};
    if (scoreUs == null) newErrors.score_us = 'Score is required';
    if (scoreOpponent == null) newErrors.score_opponent = 'Score is required';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleUpdateScore = () => {
    if (!validateScores()) return;
    onUpdateScore(match.id, scoreUs!, scoreOpponent!);
  };

  const handleEndMatch = () => {
    if (!validateScores()) return;
    onEndMatch(match.id, scoreUs!, scoreOpponent!);
  };

  const handleClose = () => {
    setScoreUs(null);
    setScoreOpponent(null);
    setErrors({});
    onClose();
  };

  const statusBadge = (status: string) => {
    const color =
      status === 'live'
        ? 'bg-red-500/10 text-red-400 border-red-500/20'
        : status === 'past'
          ? 'bg-green-500/10 text-green-400 border-green-500/20'
          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest border ${color}`}
      >
        {status === 'live' && <Radio size={10} className="animate-pulse" />}
        {status}
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/5 backdrop-blur-[1px]" onClick={handleClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg mx-4 bg-ignite-800 border border-ignite-700 overflow-hidden">
        {/* Corner accents */}
        <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/20" />
        <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/20" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-ignite-900/50 border-b border-ignite-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-ignite-primary/10 border border-ignite-primary/30 flex items-center justify-center clip-corner">
              <Swords size={14} className="text-ignite-primary" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-widest">
                Match Control
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">{match.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {statusBadge(match.status)}
            <button
              onClick={handleClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-ignite-700 transition-colors clip-corner"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Match Preview Card */}
        <div className="px-6 pt-6">
          <div className="bg-ignite-900/50 border border-ignite-700 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-ignite-900/80 border-b border-ignite-700">
              <span className="px-2 py-0.5 bg-ignite-primary/10 border border-ignite-primary/20 text-ignite-primary text-[8px] font-black uppercase tracking-widest">
                {match.game?.name}
              </span>
              <span className="text-ignite-gray-600 text-[10px] font-medium">
                {match.match_date
                  ? new Date(match.match_date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '-'}
              </span>
            </div>

            <div className="flex items-center justify-between p-6">
              {/* Our team */}
              <div className="flex flex-col items-center space-y-2 flex-1">
                <div className="w-14 h-14 clip-corner overflow-hidden bg-ignite-700">
                  {match.team?.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={match.team.logo_url}
                      alt={match.team.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white text-sm font-black">
                      {match.team?.name?.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-black text-white uppercase tracking-wider text-center">
                  {match.team?.name}
                </span>
              </div>

              {/* Score display */}
              <div className="flex flex-col items-center px-4">
                {isLive && match.score_us != null && match.score_opponent != null ? (
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-white">{match.score_us}</span>
                    <span className="text-xs font-black text-ignite-gray-600">:</span>
                    <span className="text-2xl font-black text-white">{match.score_opponent}</span>
                  </div>
                ) : (
                  <Swords size={20} className="text-ignite-600" />
                )}
                <span className="text-[8px] text-ignite-gray-600 font-black uppercase tracking-widest mt-2">
                  VS
                </span>
              </div>

              {/* Opponent */}
              <div className="flex flex-col items-center space-y-2 flex-1">
                <div className="w-14 h-14 bg-ignite-700 clip-corner flex items-center justify-center">
                  <span className="text-white font-black text-sm uppercase">
                    {match.opponent?.substring(0, 2).toUpperCase()}
                  </span>
                </div>
                <span className="text-[10px] font-black text-white uppercase tracking-wider text-center">
                  {match.opponent}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* === UPCOMING STATE: Set Live button === */}
        {isUpcoming && (
          <div className="px-6 py-6">
            <div className="bg-ignite-900/30 border border-ignite-700 p-4 text-center">
              <p className="text-slate-400 text-xs mb-4">
                Match ini belum dimulai. Klik tombol di bawah untuk memulai pertandingan.
              </p>
              <CButton onClick={() => onSetLive(match.id)} disabled={isLoading} className="w-full">
                {isLoading && pendingAction === 'set-live' ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Play size={14} />
                )}
                <span>Mulai Match — Set LIVE</span>
              </CButton>
            </div>
          </div>
        )}

        {/* === LIVE STATE: Score inputs + actions === */}
        {isLive && (
          <div className="px-6 pt-4 pb-6 space-y-4">
            {/* Score section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-[1px] bg-ignite-600" />
                <span className="text-[10px] font-black text-ignite-gray-600 uppercase tracking-widest">
                  Update Skor
                </span>
                <div className="flex-1 h-[1px] bg-ignite-600/30" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <CInput
                  inputClassName="bg-ignite-900/30"
                  label={`Skor ${match.team?.name ?? 'Tim'}`}
                  placeholder="0"
                  value={scoreUs ?? ''}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '');
                    setScoreUs(val === '' ? null : Number(val));
                    if (errors.score_us) setErrors((prev) => ({ ...prev, score_us: undefined }));
                  }}
                  error={!!errors.score_us}
                  helperText={errors.score_us}
                />
                <CInput
                  inputClassName="bg-ignite-900/30"
                  label={`Skor ${match.opponent}`}
                  placeholder="0"
                  value={scoreOpponent ?? ''}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '');
                    setScoreOpponent(val === '' ? null : Number(val));
                    if (errors.score_opponent)
                      setErrors((prev) => ({ ...prev, score_opponent: undefined }));
                  }}
                  error={!!errors.score_opponent}
                  helperText={errors.score_opponent}
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <CButton
                onClick={handleUpdateScore}
                disabled={isLoading}
                variant="outlined"
                className="flex-1"
              >
                {isLoading && pendingAction === 'update-score' ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Swords size={14} />
                )}
                <span>Update Skor</span>
              </CButton>
              <CButton onClick={handleEndMatch} disabled={isLoading} className="flex-1">
                {isLoading && pendingAction === 'end-match' ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={14} />
                )}
                <span>Akhiri Match</span>
              </CButton>
            </div>
          </div>
        )}

        {/* Close button for all states */}
        <div className="flex items-center justify-end px-6 py-3 border-t border-ignite-700 bg-ignite-900/30">
          <CButtonOutline onClick={handleClose}>Close</CButtonOutline>
        </div>
      </div>
    </div>
  );
}
