'use client';

import { ArrowLeft } from 'lucide-react';
import useQuoteFormContext from '../hooks';

export default function Header() {
  const { router, isCreate } = useQuoteFormContext();
  const title = isCreate ? 'Add Founder Quote' : 'Update Founder Quote';
  const subtitle = isCreate
    ? 'Add a new inspirational quote shown on the foundation page'
    : 'Update the founder quote and translation';

  return (
    <div className="w-full flex gap-5">
      <div>
        <button
          onClick={() => router.push('/admin/landing-foundations')}
          className="p-2.5 text-slate-400 cursor-pointer hover:text-white bg-ignite-800 hover:bg-ignite-800 border border-transparent hover:border-ignite-700 transition-all clip-corner"
        >
          <ArrowLeft size={20} />
        </button>
      </div>
      <div>
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-[2px] bg-gradient-to-r from-ignite-primary to-ignite-secondary" />
          <span className="text-ignite-secondary text-[10px] font-black uppercase italic tracking-[0.3em]">
            Landing CMS
          </span>
        </div>
        <h1 className="text-xl font-black text-white tracking-tighter">{title}</h1>
        <p className="text-slate-300 text-sm leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
