'use client';

import Link from 'next/link';

import { MapPin, Phone } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

const Footer: React.FC = () => {
  const { t } = useI18n();

  return (
    <footer className="bg-ignite-800 border-t border-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded flex items-center justify-center font-black text-sm italic text-white">
                TC
              </div>
              <span className="text-lg font-bold tracking-tight text-white uppercase">
                TalentCore
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">{t('footer.tagline')}</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              {t('footer.foundation')}
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/foundation"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors"
                >
                  {t('footer.aboutUs')}
                </Link>
              </li>
              <li>
                <Link
                  href="/foundation"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors"
                >
                  {t('footer.ourPrograms')}
                </Link>
              </li>
              <li>
                <Link
                  href="/foundation"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors"
                >
                  {t('footer.coreValues')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">{t('footer.connect')}</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors flex items-center space-x-2"
                >
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors flex items-center space-x-2"
                >
                  <span>Twitter</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors flex items-center space-x-2"
                >
                  <span>YouTube</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">{t('footer.support')}</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors"
                >
                  {t('footer.contactUs')}
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors"
                >
                  {t('footer.faq')}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 text-sm transition-colors"
                >
                  {t('footer.privacyPolicy')}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-slate-500 text-xs">{t('footer.rights')}</p>
          <div className="flex space-x-6">
            <p className="text-slate-500 text-xs flex items-center">
              <MapPin size={12} className="mr-1" /> {t('footer.location')}
            </p>
            <p className="text-slate-500 text-xs flex items-center">
              <Phone size={12} className="mr-1" /> +62 21 555 0123
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
