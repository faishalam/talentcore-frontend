import { Eye } from 'lucide-react';
import { useSponsorDetailContext } from '../../hooks';
import SectionHeader from './SectionHeader';

export default function SponsorPreview() {
  const { watchSponsorForm } = useSponsorDetailContext();

  const name = watchSponsorForm('name');
  const logoUrl = watchSponsorForm('logo_url');
  const websiteUrl = watchSponsorForm('website_url');

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

      <SectionHeader
        icon={<Eye size={18} />}
        title="Preview"
        subtitle="Preview tampilan sponsor di website"
      />

      <div className="bg-ignite-900/50 border border-ignite-700 p-6">
        <div className="flex flex-col items-center text-center gap-4">
          {/* Logo preview */}
          <div className="w-24 h-24 bg-ignite-800 border border-ignite-700 clip-corner overflow-hidden flex items-center justify-center p-3">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt={name || 'Sponsor'}
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="text-slate-600 text-[10px] font-black uppercase tracking-widest">
                Logo
              </div>
            )}
          </div>

          {/* Name */}
          <div>
            <p className="text-sm font-black text-white uppercase tracking-wider">
              {name || 'Nama Sponsor'}
            </p>
          </div>

          {/* Website link */}
          {websiteUrl && (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-bold text-ignite-primary uppercase tracking-widest hover:underline"
            >
              Visit Website →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
