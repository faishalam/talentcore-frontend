'use client';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { useState } from 'react';
import { useReveal } from '@/utils/useReveal';

const FAQ_ITEMS = [
  {
    question: 'Siapa saja yang bisa mendaftar sebagai talent TalentCore?',
    answer:
      'Semua gamer berusia minimal 15 tahun yang memiliki passion dan dedikasi di dunia esports kompetitif. Tidak diperlukan pengalaman profesional sebelumnya — kami menerima pemain dari semua level, dari pemula hingga semi-pro.',
  },
  {
    question: 'Game apa saja yang tersedia di TalentCore?',
    answer:
      'Saat ini kami memiliki divisi aktif untuk Mobile Legends, Valorant, PUBG Mobile, Free Fire, dan Honor of Kings. Divisi baru akan dibuka sesuai perkembangan ekosistem esports nasional.',
  },
  {
    question: 'Apakah ada biaya untuk mengikuti program training?',
    answer:
      'Program dasar kami sepenuhnya gratis. Talent yang berhasil masuk ke program lanjutan (Pro Pipeline) akan mendapatkan fasilitas penuh termasuk perangkat, koneksi, dan coaching profesional tanpa biaya.',
  },
  {
    question: 'Bagaimana proses seleksi talent berlangsung?',
    answer:
      'Proses seleksi terdiri dari 3 tahap: (1) Pendaftaran online dan review profil, (2) Tryout gameplay selama 2 minggu, (3) Wawancara dengan tim coaching. Keputusan final akan dikirim via email dalam 7 hari kerja setelah tahap akhir.',
  },
  {
    question: 'Apakah ada jaminan karir profesional setelah program?',
    answer:
      'Kami memiliki jaringan langsung dengan organisasi esports tier-1 di Asia Tenggara. Talent terbaik kami aktif dijembatani untuk trial dan kontrak profesional. Namun hasil akhir bergantung pada performa dan komitmen masing-masing talent.',
  },
  {
    question: 'Berapa lama durasi program training berlangsung?',
    answer:
      'Program Basic berlangsung selama 3 bulan. Talent yang lolos evaluasi akan dilanjutkan ke program Advanced selama 6 bulan. Total pipeline dari pemula hingga siap profesional dirancang dalam 12 bulan.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useReveal();
  return (
    <section ref={containerRef} className="relative bg-[#0A0A0A] py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20"></div>

      {/* Accent corners */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#FF6B00]/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-[#F5E600]/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left — heading */}
          <div className="lg:sticky lg:top-24 reveal-left">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-[2px] bg-[#FF6B00]"></div>
              <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.3em]">
                FAQ
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-[1] mb-6">
              PERTANYAAN
              <br />
              <span className="text-[#F5E600]">UMUM</span>
            </h2>
            <p className="text-[#666] text-sm leading-relaxed mb-8">
              Segala yang perlu kamu tahu sebelum mendaftar — mulai dari proses seleksi, program
              training, hingga jalur karir profesional.
            </p>

            {/* Decorative icon block */}
            <div className="inline-flex items-center gap-4 p-4 bg-[#1C1C1C] border border-[#2A2A2A] clip-corner">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FF6B00]/20 to-[#F5E600]/10 clip-corner flex items-center justify-center text-[#F5E600]">
                <MessageCircleQuestion size={18} />
              </div>
              <div>
                <p className="text-[9px] text-[#666] font-black uppercase tracking-[0.2em]">
                  Masih ada pertanyaan?
                </p>
                <a
                  href="/contact"
                  className="text-[#FF6B00] text-xs font-black uppercase tracking-widest hover:text-[#F5E600] transition-colors"
                >
                  Hubungi Kami →
                </a>
              </div>
            </div>
          </div>

          {/* Right — accordion */}
          <div className="reveal-right delay-100">
            <div className="space-y-3">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={i}
                    className={`border transition-all duration-200 ${
                      isOpen
                        ? 'border-[#FF6B00]/40 bg-[#1C1C1C]'
                        : 'border-[#2A2A2A] bg-[#1C1C1C]/50 hover:border-[#FF6B00]/20'
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-widest min-w-[24px]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-bold text-white text-sm md:text-base leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <div
                        className={`flex-shrink-0 w-7 h-7 clip-corner flex items-center justify-center transition-colors duration-300 ${
                          isOpen ? 'bg-[#FF6B00]/20 text-[#FF6B00]' : 'bg-[#2A2A2A] text-[#666]'
                        }`}
                      >
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </div>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-6 pb-6 pl-[3.5rem]">
                        <div className="w-8 h-[1px] bg-[#FF6B00]/30 mb-3"></div>
                        <p className="text-[#888] text-sm leading-relaxed">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
