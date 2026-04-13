import { Images, Newspaper, Play } from 'lucide-react';
import useNewsPublicContext from '../hooks';

const TABS: { id: null | string; label: string; icon: React.ReactNode }[] = [
  { id: 'news', label: 'Latest News', icon: <Newspaper size={13} /> },
  { id: 'image', label: 'Images', icon: <Images size={13} /> },
  { id: 'video', label: 'Videos', icon: <Play size={13} /> },
];

export default function HeroSection() {
  const { activeTab, setActiveTab } = useNewsPublicContext();
  return (
    <>
      <div className="relative z-10 pt-v pb-0">
        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-[#1C1C1C] border border-[#FF6B00]/20 clip-corner mb-8 reveal-scale">
          <Newspaper size={12} className="text-[#FF6B00]" />
          <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.2em]">
            Media Center
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-4 reveal">
          NEWS &amp;
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#F5E600] to-[#FF9900]">
            MEDIA
          </span>
        </h1>
        <p className="text-[#888] max-w-xl text-base mb-12 reveal delay-100">
          Stay updated with the latest news, training highlights, gallery, and video content from
          TalentCore Esports Foundation.
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center border-b border-[#2A2A2A] reveal delay-200">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2 -mb-[1px] ${
                activeTab === tab.id
                  ? 'text-[#F5E600] border-[#F5E600]'
                  : 'text-[#666] border-transparent hover:text-white'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
