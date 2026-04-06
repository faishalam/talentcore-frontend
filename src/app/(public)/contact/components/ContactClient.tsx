'use client';
import { ChevronRight, Loader2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useContactPublicContext } from '../hooks';
import { useReveal } from '@/utils/useReveal';

const CONTACT_INFO = [
  {
    icon: <MapPin size={18} className="text-[#FF6B00]" />,
    label: 'Head Office',
    lines: ['Jl. Jenderal Sudirman Kav. 52-53, SCBD', 'Jakarta Selatan, 12190'],
  },
  {
    icon: <Mail size={18} className="text-[#FF6B00]" />,
    label: 'Email',
    lines: ['contact@talentcore.org', 'recruitment@talentcore.org'],
  },
  {
    icon: <Phone size={18} className="text-[#FF6B00]" />,
    label: 'Telepon',
    lines: ['+62 21 5785 1234', 'Senin – Jumat, 09.00 – 18.00 WIB'],
  },
];

export default function ContactClient() {
  const containerRef = useReveal();
  const { form, isSubmitting, onSubmit } = useContactPublicContext();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      {/* ── Hero ──────────────────────────────────────── */}
      <div className="relative z-10 pt-24 pb-16">
        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-[#1C1C1C] border border-[#FF6B00]/20 clip-corner mb-8 reveal-scale">
          <MessageSquare size={12} className="text-[#FF6B00]" />
          <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.2em]">
            Hubungi Kami
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-4 reveal">
          GET IN
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#F5E600] to-[#FF9900]">
            TOUCH
          </span>
        </h1>
        <p className="text-[#888] max-w-lg text-base reveal delay-100">
          Punya pertanyaan, ingin berkolaborasi, atau sekadar ingin tahu lebih tentang TalentCore?
          Kirim pesan dan kami akan membalas secepatnya.
        </p>
      </div>

      {/* ── Main Content ─────────────────────────────── */}
      <div className="relative z-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8 reveal-left">
            <div>
              <h2 className="text-white font-black text-lg uppercase tracking-tight mb-6">
                Informasi Kontak
              </h2>
              <div className="space-y-6">
                {CONTACT_INFO.map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex items-start gap-4 p-5 bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#FF6B00]/30 transition-all"
                  >
                    <div className="w-10 h-10 bg-[#FF6B00]/10 flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[#888] text-[10px] font-black uppercase tracking-widest mb-1.5">
                        {item.label}
                      </p>
                      {item.lines.map((line, i) => (
                        <p key={i} className={`text-sm ${i === 0 ? 'text-white font-medium' : 'text-[#666]'}`}>
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-[#1C1C1C] border border-[#2A2A2A] p-5">
              <p className="text-[#888] text-[10px] font-black uppercase tracking-widest mb-4">
                Lihat Juga
              </p>
              <div className="space-y-2">
                {[
                  { label: 'Loker & Rekrutmen', href: '/career' },
                  { label: 'Lokasi Kantor Kami', href: '/offices' },
                  { label: 'Tentang Foundation', href: '/foundation' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between px-3 py-2.5 text-[#888] hover:text-white text-xs font-bold uppercase tracking-wider border border-transparent hover:border-[#2A2A2A] hover:bg-[#0A0A0A] transition-all group"
                  >
                    {link.label}
                    <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-3 reveal-right delay-100">
            <div className="relative bg-[#1C1C1C] border border-[#2A2A2A] p-8">
              <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-[#FF6B00]/10"></div>
              <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-[#FF6B00]/10"></div>

              <h2 className="text-white font-black text-lg uppercase tracking-tight mb-6">
                Kirim Pesan
              </h2>

              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
                      Nama <span className="text-[#FF6B00]">*</span>
                    </label>
                    <input
                      {...register('name')}
                      placeholder="Nama lengkap"
                      className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors placeholder:text-[#333]"
                    />
                    {errors.name && (
                      <p className="text-[#FF6B00] text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
                      Email <span className="text-[#FF6B00]">*</span>
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors placeholder:text-[#333]"
                    />
                    {errors.email && (
                      <p className="text-[#FF6B00] text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
                    Subjek <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    {...register('subject')}
                    placeholder="Topik pertanyaan Anda"
                    className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors placeholder:text-[#333]"
                  />
                  {errors.subject && (
                    <p className="text-[#FF6B00] text-xs mt-1">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
                    Pesan <span className="text-[#FF6B00]">*</span>
                  </label>
                  <textarea
                    {...register('message')}
                    rows={6}
                    placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                    className="w-full bg-[#0A0A0A] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors placeholder:text-[#333] resize-none"
                  />
                  {errors.message && (
                    <p className="text-[#FF6B00] text-xs mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-[#0A0A0A] font-black uppercase tracking-widest text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed glow-pulse"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      Kirim Pesan
                      <ChevronRight size={15} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ── Map ──────────────────────────────────────── */}
      <div className="relative z-10 w-screen -mx-[calc(50vw-50%)] border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-[#888] text-[10px] font-black uppercase tracking-[0.3em] mb-6 text-center">
            Head Office — Jakarta Selatan
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-b from-[#0A0A0A] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10 pointer-events-none"></div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4039046753064!2d106.81695!3d-6.22406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f19b3c9c5f7f%3A0x0!2sJl.%20Jenderal%20Sudirman%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1699000000000!5m2!1sen!2sid"
            width="100%"
            height="450"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
