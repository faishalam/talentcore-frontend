'use client';
import { Building2, ChevronRight, Clock, Mail, MapPin, Phone, Zap } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';
import useOfficesPublicContext from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

const staggerDelays = ['delay-100', 'delay-200', 'delay-300', 'delay-400'];

function getMapsUrl(lat: string | null, lng: string | null, address: string | null, city: string) {
  if (lat && lng) {
    return `https://maps.google.com/?q=${lat},${lng}`;
  }

  const query = [address, city].filter(Boolean).join(' ');
  return `https://maps.google.com/?q=${encodeURIComponent(query)}`;
}

function getMapsEmbedUrl(
  lat: string | null,
  lng: string | null,
  address: string | null,
  city: string,
) {
  if (lat && lng) {
    return `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  }

  const query = [address, city].filter(Boolean).join(' ');
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
}

export default function OfficesClient() {
  const { officesDataList, isLoadingOfficesDataList } = useOfficesPublicContext();
  const { t } = useI18n();
  const containerRef = useReveal([officesDataList]);

  const headOffice = officesDataList?.head_office;
  const activeOffices = officesDataList?.active ?? [];
  const futureOffices = officesDataList?.future ?? [];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 pt-24 pb-16">
        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-ignite-800 border border-ignite-primary/20 clip-corner mb-8 reveal-scale">
          <Building2 size={12} className="text-ignite-primary" />
          <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.2em]">
            {t('offices.ourLocations')}
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-4 reveal">
          {t('offices.title1')}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ignite-primary via-ignite-accent to-ignite-secondary">
            {t('offices.title2')}
          </span>
        </h1>
        <p className="text-ignite-gray-400 max-w-xl text-base reveal delay-100">
          {t('offices.desc')}
        </p>
      </div>

      {isLoadingOfficesDataList ? (
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 mb-24 animate-pulse">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="bg-ignite-800 border border-ignite-700 p-6 space-y-3">
              <div className="h-4 bg-ignite-700 w-1/2" />
              <div className="h-3 bg-ignite-700 w-4/5" />
              <div className="h-3 bg-ignite-700 w-3/5" />
              <div className="h-12 bg-ignite-700 w-full" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="relative z-10 mb-24">
            <div className="flex items-center gap-4 mb-10 reveal">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-ignite-primary/40 to-transparent"></div>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-ignite-primary">
                {t('offices.activeOffices')}
              </h2>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-ignite-primary/40 to-transparent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeOffices.map((office, idx) => (
                <div
                  key={office.id}
                  className={`group relative bg-ignite-800 border border-ignite-700 hover:border-ignite-primary/40 transition-all overflow-hidden ${
                    idx % 2 === 0 ? 'reveal-left' : 'reveal-right delay-100'
                  }`}
                >
                  <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-ignite-primary/10 group-hover:border-ignite-primary/40 transition-colors"></div>
                  <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-ignite-primary/10 group-hover:border-ignite-primary/40 transition-colors"></div>
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-ignite-primary/5 blur-[40px] rounded-full group-hover:bg-ignite-primary/10 transition-all"></div>

                  <div className="px-6 pt-6 pb-4 border-b border-ignite-700">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {office.is_head_office && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ignite-primary/10 border border-ignite-primary/30 text-ignite-primary text-[9px] font-black uppercase tracking-widest mb-3">
                            <Zap size={9} fill="currentColor" /> {t('offices.headOffice')}
                          </span>
                        )}
                        <h3 className="text-white font-black text-lg leading-tight">
                          {office.name}
                        </h3>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-ignite-primary/20 to-ignite-accent/10 clip-corner flex items-center justify-center flex-shrink-0">
                        <Building2 size={18} className="text-ignite-primary" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 relative z-10">
                    <div className="flex items-start gap-3">
                      <MapPin size={13} className="text-ignite-primary mt-0.5 flex-shrink-0" />
                      <div>
                        {office.address && (
                          <p className="text-white text-sm font-medium">{office.address}</p>
                        )}
                        <p className="text-ignite-gray-400 text-xs">{office.city}</p>
                      </div>
                    </div>

                    {office.phone && (
                      <div className="flex items-center gap-3">
                        <Phone size={13} className="text-ignite-gray-400 flex-shrink-0" />
                        <a
                          href={`tel:${office.phone}`}
                          className="text-ignite-gray-100 text-sm hover:text-white transition-colors"
                        >
                          {office.phone}
                        </a>
                      </div>
                    )}

                    {office.email && (
                      <div className="flex items-center gap-3">
                        <Mail size={13} className="text-ignite-gray-400 flex-shrink-0" />
                        <a
                          href={`mailto:${office.email}`}
                          className="text-ignite-gray-100 text-sm hover:text-ignite-accent transition-colors"
                        >
                          {office.email}
                        </a>
                      </div>
                    )}

                    <p className="text-ignite-gray-600 text-xs leading-relaxed border-t border-ignite-700 pt-4">
                      {office.description}
                    </p>

                    <a
                      href={getMapsUrl(office.lat, office.lng, office.address, office.city)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-ignite-primary text-[10px] font-black uppercase tracking-widest hover:gap-3 transition-all mt-2"
                    >
                      {t('offices.openInGoogleMaps')} <ChevronRight size={10} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {headOffice && (
            <div className="relative z-10 mb-24">
              <div className="flex items-center gap-4 mb-8 reveal">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-ignite-accent/40 to-transparent"></div>
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-ignite-accent">
                  {t('offices.headOffice')} - {headOffice.city}
                </h2>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-ignite-accent/40 to-transparent"></div>
              </div>
              <a
                href={getMapsUrl(
                  headOffice.lat,
                  headOffice.lng,
                  headOffice.address,
                  headOffice.city,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block border border-ignite-700 overflow-hidden reveal delay-100 bg-gradient-to-r from-ignite-800 to-[#0F0F0F] p-8 hover:border-ignite-accent/40 transition-colors"
              >
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-ignite-accent/20 z-10"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-ignite-accent/20 z-10"></div>
                <p className="text-ignite-accent text-[10px] uppercase font-black tracking-widest mb-2">
                  {t('offices.openMapLocation')}
                </p>
                <h3 className="text-white text-2xl font-black uppercase tracking-tight mb-2">
                  {headOffice.name}
                </h3>
                <p className="text-ignite-gray-400 text-sm">{headOffice.address ?? headOffice.city}</p>
              </a>

              <div className="relative border border-ignite-700 overflow-hidden reveal delay-100 mt-6">
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-ignite-accent/20 z-10"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-ignite-accent/20 z-10"></div>
                <iframe
                  src={getMapsEmbedUrl(
                    headOffice.lat,
                    headOffice.lng,
                    headOffice.address,
                    headOffice.city,
                  )}
                  width="100%"
                  height="400"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map ${headOffice.name}`}
                ></iframe>
              </div>
            </div>
          )}

          <div className="relative z-10 w-screen -mx-[calc(50vw-50%)] bg-ignite-800/40 border-y border-ignite-700 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-4 mb-12 reveal">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-ignite-accent/30 to-transparent"></div>
                <div className="text-center">
                  <p className="text-ignite-accent text-[10px] font-black uppercase tracking-[0.3em] mb-1">
                    {t('offices.comingSoon')}
                  </p>
                  <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                    {t('offices.futureExpansions')}
                  </h2>
                </div>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-ignite-accent/30 to-transparent"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {futureOffices.map((office, idx) => (
                  <div
                    key={office.id}
                    className={`group relative bg-ignite-900 border border-ignite-700 border-dashed hover:border-ignite-accent/30 transition-all p-6 overflow-hidden reveal ${
                      staggerDelays[idx % staggerDelays.length]
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-ignite-accent/10 group-hover:border-ignite-accent/30 transition-colors"></div>
                    <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-ignite-accent/3 blur-[20px] rounded-full group-hover:bg-ignite-accent/8 transition-all"></div>

                    <div className="flex items-center gap-2 mb-4">
                      <Clock size={11} className="text-ignite-gray-800" />
                      <span className="text-ignite-gray-800 text-[10px] font-bold uppercase tracking-widest">
                        {t('offices.planned')}
                      </span>
                    </div>
                    <div className="w-8 h-8 bg-ignite-800 border border-ignite-700 flex items-center justify-center mb-4">
                      <span className="text-ignite-gray-800 text-xs font-black">
                        {String(office.order).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="text-ignite-gray-400 font-black text-sm mb-1 group-hover:text-white transition-colors">
                      {office.city}
                    </h3>
                    <p className="text-ignite-gray-700 text-[11px] leading-relaxed line-clamp-3">
                      {office.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <p className="text-ignite-gray-800 text-xs">
                  {t('offices.interestedBringing')}{' '}
                  <Link
                    href="/contact"
                    className="text-ignite-primary hover:text-ignite-accent transition-colors font-bold"
                  >
                    {t('offices.contactUs')}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
