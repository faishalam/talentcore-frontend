import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import useTalentDetailContext from '../hooks';

export default function Header() {
  const { mode } = useTalentDetailContext();
  const router = useRouter();

  const title = mode === 'view' ? 'Talent Detail' : mode === 'update' ? 'Update Talent' : 'Add Talent';
  const subtitle = mode === 'view' ? 'View talent information and statistics' : mode === 'update' ? 'Update talent information and statistics' : 'Register a new talent';
  return (
    <>
      <div className="w-full flex gap-5">
        <div>
          <button
            onClick={() => router.push('/admin/talents')}
            className="p-2.5 text-slate-400 cursor-pointer hover:text-white bg-ignite-800 hover:bg-ignite-800 border border-transparent hover:border-ignite-700 transition-all clip-corner"
          >
            <ArrowLeft size={20} />
          </button>
        </div>

        <div>
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-[2px] bg-gradient-to-r from-ignite-primary to-ignite-secondary" />
            <span className="text-ignite-secondary text-[10px] font-black uppercase italic tracking-[0.3em]">
              Talent Management
            </span>
          </div>
          <h1 className="text-xl font-black text-white tracking-tighter">
            {title}
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </>
  );
}
