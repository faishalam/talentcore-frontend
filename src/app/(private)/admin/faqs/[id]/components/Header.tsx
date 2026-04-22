import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import useFaqDetailContext from '../hooks';

export default function Header() {
  const { mode } = useFaqDetailContext();
  const router = useRouter();

  const title =
    mode === 'view' ? 'FAQ Detail' : mode === 'update' ? 'Update FAQ' : 'Add FAQ';
  const subtitle =
    mode === 'view'
      ? 'View FAQ details'
      : mode === 'update'
        ? 'Update question, answer, and visibility'
        : 'Add a new FAQ to public list';

  return (
    <div className="w-full flex gap-5">
      <div>
        <button
          onClick={() => router.push('/admin/faqs')}
          className="p-2.5 text-slate-400 cursor-pointer hover:text-white bg-ignite-800 hover:bg-ignite-800 border border-transparent hover:border-ignite-700 transition-all clip-corner"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      <div>
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-[2px] bg-gradient-to-r from-ignite-primary to-ignite-secondary" />
          <span className="text-ignite-secondary text-[10px] font-black uppercase italic tracking-[0.3em]">
            FAQ Management
          </span>
        </div>
        <h1 className="text-xl font-black text-white tracking-tighter">{title}</h1>
        <p className="text-slate-300 text-sm leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
