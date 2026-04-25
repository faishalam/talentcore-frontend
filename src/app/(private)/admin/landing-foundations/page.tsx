'use client';

import { Building2, Quote } from 'lucide-react';
import { Skeleton } from '@mui/material';
import useGlobalContext from '../../hooks';
import useLandingFoundationsContext from './hooks';
import FoundationTab from './components/FoundationTab';
import QuoteFounderTab from './components/QuoteFounderTab';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function LandingFoundationsPage() {
  const { isLoadingDataProfile } = useGlobalContext();
  const { activeTab, setActiveTab } = useLandingFoundationsContext();

  if (isLoadingDataProfile) {
    return (
      <div className="space-y-6">
        <Skeleton variant="text" width={320} height={36} sx={sx} />
        <Skeleton variant="rectangular" height={300} sx={{ ...sx, borderRadius: 1 }} />
      </div>
    );
  }

  const tabs: Array<{ key: typeof activeTab; label: string; icon: React.ReactNode }> = [
    { key: 'foundations', label: 'Foundation', icon: <Building2 size={14} /> },
    { key: 'quotes', label: 'Founder Quotes', icon: <Quote size={14} /> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-[2px] bg-gradient-to-r from-ignite-primary to-ignite-secondary" />
          <span className="text-ignite-secondary text-[10px] font-black uppercase italic tracking-[0.3em]">
            Landing CMS
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter">
          Foundation & Quotes
        </h1>
        <p className="text-slate-300 text-sm leading-relaxed mt-1 max-w-2xl">
          Manage about us / vision & mission section and inspirational founder quotes shown on the
          foundation page.
        </p>
      </div>

      <div className="bg-ignite-800 border border-ignite-700">
        <div className="flex">
          {tabs.map((t) => {
            const isActive = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`relative flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                  isActive ? 'text-ignite-primary' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.icon}
                {t.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ignite-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'foundations' ? <FoundationTab /> : <QuoteFounderTab />}
    </div>
  );
}
