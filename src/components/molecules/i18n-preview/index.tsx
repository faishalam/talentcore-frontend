'use client';

import React from 'react';
import { TI18nText } from '@/services/landing-cms/types';

const flagFor = (k: 'id' | 'en' | 'zh') => (k === 'id' ? '🇮🇩' : k === 'en' ? '🇬🇧' : '🇨🇳');

type Props = {
  value?: TI18nText | null;
  className?: string;
  preferred?: 'id' | 'en' | 'zh';
  showAllBadge?: boolean;
};

const I18nPreview: React.FC<Props> = ({
  value,
  className = '',
  preferred = 'id',
  showAllBadge = true,
}) => {
  if (!value) return <span className="text-slate-500">-</span>;
  const ordered: Array<'id' | 'en' | 'zh'> = [
    preferred,
    ...(['id', 'en', 'zh'] as const).filter((k) => k !== preferred),
  ];
  const main = ordered.map((k) => value[k]).find((v) => (v ?? '').trim().length > 0) ?? '';
  const filledLocales = (['id', 'en', 'zh'] as const).filter(
    (k) => (value[k] ?? '').trim().length > 0,
  );

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <span className="text-white font-semibold line-clamp-2">{main || '-'}</span>
      {showAllBadge && (
        <div className="flex gap-1">
          {filledLocales.map((k) => (
            <span
              key={k}
              className="text-[8px] px-1 py-[1px] bg-ignite-900/60 border border-ignite-700 text-slate-400 uppercase tracking-widest"
              title={value[k]}
            >
              {flagFor(k)} {k}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default I18nPreview;
