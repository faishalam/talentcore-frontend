'use client';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { useState } from 'react';
import { useReveal } from '@/utils/useReveal';
import { useHomePublicContext } from '../hooks';
import { useI18n } from '@/i18n/I18nProvider';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useReveal();
  const { landingHomeData } = useHomePublicContext();
  const { t } = useI18n();
  return (
    <section ref={containerRef} className="relative bg-ignite-900 py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20"></div>

      {/* Accent corners */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-ignite-primary/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-ignite-accent/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left — heading */}
          <div className="lg:sticky lg:top-24 reveal-left">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-[2px] bg-ignite-primary"></div>
              <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
                {t('home.faqLabel')}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl italic font-black text-white uppercase tracking-tight leading-[1] mb-6">
              {t('home.faqTitle1')}
              <br />
              <span className="text-ignite-accent">{t('home.faqTitle2')}</span>
            </h2>
            <p className="text-ignite-gray-600 text-sm leading-relaxed mb-8">{t('home.faqDesc')}</p>

            {/* Decorative icon block */}
            <div className="inline-flex items-center gap-4 p-4 bg-ignite-800 border border-ignite-700 clip-corner">
              <div className="w-10 h-10 bg-gradient-to-br from-ignite-primary/20 to-ignite-accent/10 clip-corner flex items-center justify-center text-ignite-accent">
                <MessageCircleQuestion size={18} />
              </div>
              <div>
                <p className="text-[9px] text-ignite-gray-600 font-black uppercase tracking-[0.2em]">
                  {t('home.stillHaveQuestions')}
                </p>
                <a
                  href="/contact"
                  className="text-ignite-primary text-xs font-black uppercase tracking-widest hover:text-ignite-accent transition-colors"
                >
                  {t('home.contactUsArrow')}
                </a>
              </div>
            </div>
          </div>

          {/* Right — accordion */}
          <div className="reveal-right delay-100">
            <div className="space-y-3">
              {landingHomeData?.faqs.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={i}
                    className={`border transition-all duration-200 ${
                      isOpen
                        ? 'border-ignite-primary/40 bg-ignite-800'
                        : 'border-ignite-700 bg-ignite-800/50 hover:border-ignite-primary/20'
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-ignite-primary text-[10px] font-black uppercase tracking-widest min-w-[24px]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-bold text-white text-sm md:text-base leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <div
                        className={`flex-shrink-0 w-7 h-7 clip-corner flex items-center justify-center transition-colors duration-300 ${
                          isOpen
                            ? 'bg-ignite-primary/20 text-ignite-primary'
                            : 'bg-ignite-700 text-ignite-gray-600'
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
                        <div className="w-8 h-[1px] bg-ignite-primary/30 mb-3"></div>
                        <p className="text-ignite-gray-400 text-sm leading-relaxed">
                          {item.answer}
                        </p>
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
