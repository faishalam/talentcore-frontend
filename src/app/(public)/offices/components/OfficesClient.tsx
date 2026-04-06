'use client';
import { Building2, ChevronRight, Clock, Mail, MapPin, Phone, Zap } from 'lucide-react';
import Link from 'next/link';
import { useReveal } from '@/utils/useReveal';

type TOffice = {
  id: string;
  name: string;
  address: string;
  city: string;
  is_head_office: boolean;
  is_future_plan: boolean;
  detail?: string;
  phone?: string;
  email?: string;
};

const OFFICES: TOffice[] = [
  {
    id: '1',
    name: 'TalentCore Head Office',
    address: 'Jl. Jenderal Sudirman Kav. 52-53, SCBD',
    city: 'Jakarta Selatan',
    is_head_office: true,
    is_future_plan: false,
    detail:
      'Gedung utama TalentCore. Berisi fasilitas training 60 station, coaching suite, production studio, dan kantor manajemen.',
    phone: '+62 21 5785 1234',
    email: 'contact@talentcore.org',
  },
  {
    id: '2',
    name: 'TalentCore Surabaya',
    address: 'Jl. Raya Darmo No. 68',
    city: 'Surabaya',
    is_head_office: false,
    is_future_plan: false,
    detail:
      'Kantor regional Jawa Timur. Melayani rekrutmen dan pelatihan talent di wilayah Surabaya dan sekitarnya.',
    phone: '+62 31 5678 9012',
    email: 'surabaya@talentcore.org',
  },
];

const FUTURE_OFFICES: TOffice[] = [
  {
    id: '3',
    name: 'TalentCore Bandung',
    address: 'Jl. Asia Afrika No. 8',
    city: 'Bandung',
    is_head_office: false,
    is_future_plan: true,
    detail:
      'Ekspansi ke kota kreatif — menyasar ekosistem gamer dan konten kreator di area Bandung Raya.',
  },
  {
    id: '4',
    name: 'TalentCore Bali',
    address: 'Jl. Sunset Road',
    city: 'Kuta, Bali',
    is_head_office: false,
    is_future_plan: true,
    detail:
      'Unit regional untuk talent lokal Bali dan Nusa Tenggara, dengan fokus pada esports tourism.',
  },
  {
    id: '5',
    name: 'TalentCore Medan',
    address: 'Jl. Gatot Subroto No. 333',
    city: 'Medan',
    is_head_office: false,
    is_future_plan: true,
    detail: 'Menjangkau potensi talent di Sumatera Utara dan wilayah Sumatera pada umumnya.',
  },
  {
    id: '6',
    name: 'TalentCore Makassar',
    address: 'Jl. Sam Ratulangi No. 10',
    city: 'Makassar',
    is_head_office: false,
    is_future_plan: true,
    detail:
      'Ekspansi ke Indonesia Timur — melayani talent berbakat dari Sulawesi, Maluku, hingga Papua.',
  },
];

const EXPANSION_TIMELINE = [
  { year: '2023', label: 'Founded', city: 'Jakarta' },
  { year: '2024', label: 'Regional Unit', city: 'Surabaya' },
  { year: 'Q2 2026', label: 'Coming Soon', city: 'Bandung' },
  { year: 'Q3 2026', label: 'Coming Soon', city: 'Bali' },
  { year: '2027', label: 'Planned', city: 'Medan' },
  { year: '2027', label: 'Planned', city: 'Makassar' },
];

export default function OfficesClient() {
  const containerRef = useReveal();
  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      {/* ── Hero ──────────────────────────────────────── */}
      <div className="relative z-10 pt-24 pb-16">
        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-[#1C1C1C] border border-[#FF6B00]/20 clip-corner mb-8 reveal-scale">
          <Building2 size={12} className="text-[#FF6B00]" />
          <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.2em]">
            Our Locations
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-4 reveal">
          OFFICE
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#F5E600] to-[#FF9900]">
            NETWORK
          </span>
        </h1>
        <p className="text-[#888] max-w-xl text-base reveal delay-100">
          TalentCore berkembang ke seluruh Indonesia — mulai dari Head Office Jakarta hingga rencana
          ekspansi nasional.
        </p>
      </div>

      {/* ── Active Offices ───────────────────────────── */}
      <div className="relative z-10 mb-24">
        <div className="flex items-center gap-4 mb-10 reveal">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#FF6B00]/40 to-transparent"></div>
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-[#FF6B00]">
            Active Offices
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-[#FF6B00]/40 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFICES.map((office, idx) => (
            <div
              key={office.id}
              className={`group relative bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/40 transition-all overflow-hidden ${idx === 0 ? 'reveal-left' : 'reveal-right delay-100'}`}
            >
              {/* Corner accents */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#FF6B00]/10 group-hover:border-[#FF6B00]/40 transition-colors"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#FF6B00]/10 group-hover:border-[#FF6B00]/40 transition-colors"></div>
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#FF6B00]/5 blur-[40px] rounded-full group-hover:bg-[#FF6B00]/10 transition-all"></div>

              {/* Header */}
              <div className="px-6 pt-6 pb-4 border-b border-[#2A2A2A]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    {office.is_head_office && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-[#FF6B00] text-[9px] font-black uppercase tracking-widest mb-3">
                        <Zap size={9} fill="currentColor" /> Head Office
                      </span>
                    )}
                    <h3 className="text-white font-black text-lg leading-tight">{office.name}</h3>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FF6B00]/20 to-[#F5E600]/10 clip-corner flex items-center justify-center flex-shrink-0">
                    <Building2 size={18} className="text-[#FF6B00]" />
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4 relative z-10">
                <div className="flex items-start gap-3">
                  <MapPin size={13} className="text-[#FF6B00] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium">{office.address}</p>
                    <p className="text-[#888] text-xs">{office.city}</p>
                  </div>
                </div>

                {office.phone && (
                  <div className="flex items-center gap-3">
                    <Phone size={13} className="text-[#888] flex-shrink-0" />
                    <a
                      href={`tel:${office.phone}`}
                      className="text-[#ccc] text-sm hover:text-white transition-colors"
                    >
                      {office.phone}
                    </a>
                  </div>
                )}

                {office.email && (
                  <div className="flex items-center gap-3">
                    <Mail size={13} className="text-[#888] flex-shrink-0" />
                    <a
                      href={`mailto:${office.email}`}
                      className="text-[#ccc] text-sm hover:text-[#F5E600] transition-colors"
                    >
                      {office.email}
                    </a>
                  </div>
                )}

                {office.detail && (
                  <p className="text-[#666] text-xs leading-relaxed border-t border-[#2A2A2A] pt-4">
                    {office.detail}
                  </p>
                )}

                {/* Google Maps embed placeholder → link out */}
                {office.is_head_office && (
                  <a
                    href="https://maps.google.com/?q=SCBD+Jakarta+Selatan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#FF6B00] text-[10px] font-black uppercase tracking-widest hover:gap-3 transition-all mt-2"
                  >
                    Open in Google Maps <ChevronRight size={10} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Google Maps embed (Head Office) ──────────── */}
      <div className="relative z-10 mb-24">
        <div className="flex items-center gap-4 mb-8 reveal">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#F5E600]/40 to-transparent"></div>
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-[#F5E600]">
            Head Office — Jakarta
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-[#F5E600]/40 to-transparent"></div>
        </div>
        <div className="relative border border-[#2A2A2A] overflow-hidden reveal delay-100">
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#F5E600]/20 z-10"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#F5E600]/20 z-10"></div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4039046753064!2d106.81695!3d-6.22406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f19b3c9c5f7f%3A0x0!2sJl.%20Jenderal%20Sudirman%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1699000000000!5m2!1sen!2sid"
            width="100%"
            height="400"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* ── Future Expansions ────────────────────────── */}
      <div className="relative z-10 w-screen -mx-[calc(50vw-50%)] bg-[#1C1C1C]/40 border-y border-[#2A2A2A] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12 reveal">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#F5E600]/30 to-transparent"></div>
            <div className="text-center">
              <p className="text-[#F5E600] text-[10px] font-black uppercase tracking-[0.3em] mb-1">
                Coming Soon
              </p>
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                Future Expansions
              </h2>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-[#F5E600]/30 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FUTURE_OFFICES.map((office, idx) => (
              <div
                key={office.id}
                className={`group relative bg-[#0A0A0A] border border-[#2A2A2A] border-dashed hover:border-[#F5E600]/30 transition-all p-6 overflow-hidden reveal ${['delay-100', 'delay-200', 'delay-300', 'delay-400'][idx]}`}
              >
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#F5E600]/10 group-hover:border-[#F5E600]/30 transition-colors"></div>
                <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-[#F5E600]/3 blur-[20px] rounded-full group-hover:bg-[#F5E600]/8 transition-all"></div>

                <div className="flex items-center gap-2 mb-4">
                  <Clock size={11} className="text-[#444]" />
                  <span className="text-[#444] text-[10px] font-bold uppercase tracking-widest">
                    Planned
                  </span>
                </div>
                <div className="w-8 h-8 bg-[#1C1C1C] border border-[#2A2A2A] flex items-center justify-center mb-4">
                  <span className="text-[#444] text-xs font-black">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-[#888] font-black text-sm mb-1 group-hover:text-white transition-colors">
                  {office.city}
                </h3>
                <p className="text-[#555] text-[11px] leading-relaxed line-clamp-3">
                  {office.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-[#444] text-xs">
              Tertarik membawa TalentCore ke kotamu?{' '}
              <Link
                href="/contact"
                className="text-[#FF6B00] hover:text-[#F5E600] transition-colors font-bold"
              >
                Hubungi kami
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
