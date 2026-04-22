import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import useOfficeDetailContext from '../hooks';

export default function Header() {
  const { mode } = useOfficeDetailContext();
  const router = useRouter();

  const title =
    mode === 'view' ? 'Office Detail' : mode === 'update' ? 'Update Office' : 'Add Office';
  const subtitle =
    mode === 'view'
      ? 'View office details'
      : mode === 'update'
        ? 'Update TalentCore office data'
        : 'Add a new office location';

  return (
    <div className="w-full flex gap-5">
      <div>
        <button
          onClick={() => router.push('/admin/offices')}
          className="p-2.5 text-slate-400 cursor-pointer hover:text-white bg-ignite-800 hover:bg-ignite-800 border border-transparent hover:border-ignite-700 transition-all clip-corner"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      <div>
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-[2px] bg-gradient-to-r from-ignite-primary to-ignite-secondary" />
          <span className="text-ignite-secondary text-[10px] font-black uppercase italic tracking-[0.3em]">
            Office Management
          </span>
        </div>
        <h1 className="text-xl font-black text-white tracking-tighter">{title}</h1>
        <p className="text-slate-300 text-sm leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
