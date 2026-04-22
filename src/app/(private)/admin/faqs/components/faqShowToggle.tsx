'use client';

import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import useFaqChangeShow from '@/services/faq/useFaqChangeShow';

type FaqShowToggleProps = {
  id: string;
  value: boolean;
  question?: string;
};

export default function FaqShowToggle({ id, value, question }: FaqShowToggleProps) {
  const queryClient = useQueryClient();
  // Optimistic local state — synced with server value when it changes
  const [optimistic, setOptimistic] = useState<boolean>(value);

  useEffect(() => {
    setOptimistic(value);
  }, [value]);

  const { mutate: mutateChangeShow, isPending } = useFaqChangeShow({
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['useFaqList'] });
      queryClient.invalidateQueries({ queryKey: ['useFaqStatistics'] });
      queryClient.invalidateQueries({ queryKey: ['useFaqById', id] });
      toast.success(
        data?.is_show
          ? `FAQ "${question ?? ''}" sekarang ditampilkan`
          : `FAQ "${question ?? ''}" disembunyikan`,
      );
    },
    onError: (error) => {
      // revert optimistic
      setOptimistic(value);
      toast.error(error?.message ?? 'Failed to update visibility status');
    },
  });

  const handleToggle = () => {
    if (isPending) return;
    const next = !optimistic;
    setOptimistic(next);
    mutateChangeShow({ id, payload: { is_show: next } });
  };

  const isOn = optimistic;

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending}
      title={isOn ? 'Klik untuk sembunyikan' : 'Klik untuk tampilkan'}
      className={`group relative inline-flex items-center gap-2 px-2.5 py-1.5 border transition-all duration-300 cursor-pointer overflow-hidden
        ${
          isOn
            ? 'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-400/60 hover:bg-emerald-500/15'
            : 'bg-slate-700/30 border-slate-600/40 hover:border-slate-500/60 hover:bg-slate-700/50'
        }
        ${isPending ? 'opacity-80 cursor-wait' : ''}`}
    >
      {/* Pending shimmer overlay */}
      {isPending && (
        <span className="pointer-events-none absolute inset-0 bg-white/5 animate-pulse" />
      )}

      {/* Track */}
      <span
        className={`relative inline-flex w-8 h-4 rounded-full transition-colors duration-300
          ${isOn ? 'bg-emerald-500/70' : 'bg-slate-600/70'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white shadow-md transition-transform duration-300 flex items-center justify-center
            ${isOn ? 'translate-x-4' : 'translate-x-0'}`}
        >
          {isPending ? (
            <Loader2 size={8} className="text-slate-700 animate-spin" />
          ) : isOn ? (
            <Eye size={7} className="text-emerald-600" />
          ) : (
            <EyeOff size={7} className="text-slate-500" />
          )}
        </span>
      </span>

      {/* Label */}
      <span
        className={`text-[10px] font-black uppercase tracking-widest transition-colors
          ${isOn ? 'text-emerald-400 group-hover:text-emerald-300' : 'text-slate-400 group-hover:text-slate-300'}`}
      >
        {isPending ? '...' : isOn ? 'Tampil' : 'Sembunyi'}
      </span>
    </button>
  );
}
