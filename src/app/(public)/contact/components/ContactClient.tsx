'use client';
import { ChevronRight, Loader2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useContactPublicContext } from '../hooks';
import { useReveal } from '@/utils/useReveal';
import { useI18n } from '@/i18n/I18nProvider';

export default function ContactClient() {
  const containerRef = useReveal();
  const { t } = useI18n();
  const { form, onSubmit, isLoadingCreateInquiry } = useContactPublicContext();
  const {
    register,
    formState: { errors },
  } = form;

  const CONTACT_INFO = [
    {
      icon: <MapPin size={18} className="text-ignite-primary" />,
      label: 'Head Office',
      lines: ['Jl. Jenderal Sudirman Kav. 52-53, SCBD', 'Jakarta Selatan, 12190'],
    },
    {
      icon: <Mail size={18} className="text-ignite-primary" />,
      label: 'Email',
      lines: ['contact@talentcore.org', 'recruitment@talentcore.org'],
    },
    {
      icon: <Phone size={18} className="text-ignite-primary" />,
      label: 'Phone',
      lines: ['+62 21 5785 1234', 'Mon – Fri, 09:00 – 18:00 WIB'],
    },
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-ignite-900">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

      {/* ── Hero ──────────────────────────────────────── */}
      <div className="relative z-10 pt-24 pb-16">
        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-ignite-800 border border-ignite-primary/20 clip-corner mb-8 reveal-scale">
          <MessageSquare size={12} className="text-ignite-primary" />
          <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.2em]">
            {t('contact.contactInfo')}
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-4 reveal">
          GET IN
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ignite-primary via-ignite-accent to-ignite-secondary">
            TOUCH
          </span>
        </h1>
        <p className="text-ignite-gray-400 max-w-lg text-base reveal delay-100">
          {t('contact.sendMessage')}
        </p>
      </div>

      {/* ── Main Content ─────────────────────────────── */}
      <div className="relative z-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8 reveal-left">
            <div>
              <h2 className="text-white font-black text-lg uppercase tracking-tight mb-6">
                {t('contact.contactInfo')}
              </h2>
              <div className="space-y-6">
                {CONTACT_INFO.map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex items-start gap-4 p-5 bg-ignite-800 border border-ignite-700 hover:border-ignite-primary/30 transition-all"
                  >
                    <div className="w-10 h-10 bg-ignite-primary/10 flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-ignite-gray-400 text-[10px] font-black uppercase tracking-widest mb-1.5">
                        {item.label}
                      </p>
                      {item.lines.map((line, i) => (
                        <p
                          key={i}
                          className={`text-sm ${i === 0 ? 'text-white font-medium' : 'text-ignite-gray-600'}`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-ignite-800 border border-ignite-700 p-5">
              <p className="text-ignite-gray-400 text-[10px] font-black uppercase tracking-widest mb-4">
                {t('contact.seeAlso')}
              </p>
              <div className="space-y-2">
                {[
                  { label: t('contact.jobsRecruitment'), href: '/career' },
                  { label: t('contact.ourOfficeLocations'), href: '/offices' },
                  { label: t('contact.aboutFoundation'), href: '/foundation' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between px-3 py-2.5 text-ignite-gray-400 hover:text-white text-xs font-bold uppercase tracking-wider border border-transparent hover:border-ignite-700 hover:bg-ignite-900 transition-all group"
                  >
                    {link.label}
                    <ChevronRight
                      size={12}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-3 reveal-right delay-100">
            <div className="relative bg-ignite-800 border border-ignite-700 p-8">
              <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10"></div>
              <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10"></div>

              <h2 className="text-white font-black text-lg uppercase tracking-tight mb-6">
                {t('contact.sendMessage')}
              </h2>

              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-ignite-gray-400 mb-2">
                      {t('contact.name')} <span className="text-ignite-primary">*</span>
                    </label>
                    <input
                      {...register('name')}
                      placeholder={t('contact.namePlaceholder')}
                      className="w-full bg-ignite-900 border border-ignite-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-ignite-primary/60 transition-colors placeholder:text-ignite-gray-900"
                    />
                    {errors.name && (
                      <p className="text-ignite-primary text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-ignite-gray-400 mb-2">
                      {t('contact.email')} <span className="text-ignite-primary">*</span>
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder={t('contact.emailPlaceholder')}
                      className="w-full bg-ignite-900 border border-ignite-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-ignite-primary/60 transition-colors placeholder:text-ignite-gray-900"
                    />
                    {errors.email && (
                      <p className="text-ignite-primary text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-ignite-gray-400 mb-2">
                    {t('contact.message')} <span className="text-ignite-primary">*</span>
                  </label>
                  <textarea
                    {...register('message')}
                    rows={6}
                    placeholder={t('contact.messagePlaceholder')}
                    className="w-full bg-ignite-900 border border-ignite-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-ignite-primary/60 transition-colors placeholder:text-ignite-gray-900 resize-none"
                  />
                  {errors.message && (
                    <p className="text-ignite-primary text-xs mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoadingCreateInquiry}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-ignite-primary to-ignite-secondary text-ignite-900 font-black uppercase tracking-widest text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed glow-pulse"
                >
                  {isLoadingCreateInquiry ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      {t('contact.sending')}
                    </>
                  ) : (
                    <>
                      {t('contact.sendInquiry')}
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
      <div className="relative z-10 w-screen -mx-[calc(50vw-50%)] border-t border-ignite-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-ignite-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6 text-center">
            Head Office — Jakarta Selatan
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-b from-ignite-900 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-ignite-900 to-transparent z-10 pointer-events-none"></div>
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
