'use client';

import { ArrowLeft } from 'lucide-react';
import useAdvantageFormContext from '../hooks';

export default function Header() {
  const { router, isCreate } = useAdvantageFormContext();
  const title = isCreate ? 'Add Advantage Section' : 'Update Advantage Section';
  const subtitle = isCreate
    ? 'Create a new "why us" section displayed on the landing page'
    : 'Update the section content and manage its feature items';

  return (
    <div className="w-full flex gap-5">
      <div>
        <button
          onClick={() => router.push('/admin/landing-headlines')}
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
