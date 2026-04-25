'use client';

import Link from 'next/link';

import { Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const Footer: React.FC = () => {
  const { t } = useI18n();

  const sections = [
    {
      title: t('footer.foundation'),
      links: [
        { label: t('footer.aboutUs'), href: '/foundation/about' },
        { label: t('footer.ourPrograms'), href: '/foundation/programs' },
        { label: t('footer.coreValues'), href: '/foundation/about' },
      ],
    },
    {
      title: t('footer.quickLinks'),
      links: [
        { label: t('footer.talents'), href: '/roaster' },
        { label: t('footer.teams'), href: '/roaster' },
        { label: t('footer.news'), href: '/news' },
        { label: t('footer.careers'), href: '/career/talent' },
      ],
    },
    {
      title: t('footer.support'),
      links: [
        { label: t('footer.contactUs'), href: '/contact' },
        { label: t('footer.faq'), href: '/contact' },
        { label: t('footer.privacyPolicy'), href: '#' },
        { label: t('footer.terms'), href: '#' },
      ],
    },
  ];

  const socials = [
    { name: 'Instagram', href: '#', Icon: InstagramIcon },
    { name: 'Twitter', href: '#', Icon: TwitterIcon },
    { name: 'YouTube', href: '#', Icon: YoutubeIcon },
  ];

  return (
    <footer className="relative overflow-hidden bg-ignite-900 border-t border-ignite-700">
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-ignite-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-80 w-80 rounded-full bg-ignite-accent/5 blur-3xl" />

      {/* CTA Banner */}
      {/* <div className="relative border-b border-ignite-700 bg-gradient-to-r from-ignite-primary/10 via-ignite-secondary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex h-12 w-12 items-center justify-center bg-gradient-to-br from-ignite-primary to-ignite-accent text-ignite-900 clip-corner">
                <Zap size={22} className="fill-current" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  {t('footer.joinTitle')}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-ignite-gray-200">
                  {t('footer.joinDesc')}
                </p>
              </div>
            </div>

            <Link
              href="/career/talent"
              className="group inline-flex items-center gap-2 self-start lg:self-auto bg-ignite-primary px-6 py-3 text-sm font-black uppercase tracking-widest text-ignite-900 clip-corner transition-all hover:bg-ignite-accent hover:shadow-[0_0_24px_rgba(255,107,0,0.45)]"
            >
              {t('footer.joinCta')}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div> */}

      {/* Main */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-11 h-11 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center font-black text-lg text-ignite-900 tracking-tighter">
                  TC
                </div>
                <div className="absolute -inset-0.5 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner opacity-30 blur-sm -z-10 group-hover:opacity-60 transition-opacity" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-wider text-white leading-none uppercase">
                  TALENTCORE
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-ignite-primary font-bold mt-1">
                  Esports Foundation
                </span>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ignite-gray-200">
              {t('footer.tagline')}
            </p>

            {/* Contact mini */}
            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-3 text-xs text-ignite-gray-300">
                <span className="flex h-7 w-7 items-center justify-center bg-ignite-800 border border-ignite-700 text-ignite-primary">
                  <MapPin size={12} />
                </span>
                {t('footer.location')}
              </li>
              <li className="flex items-center gap-3 text-xs text-ignite-gray-300">
                <span className="flex h-7 w-7 items-center justify-center bg-ignite-800 border border-ignite-700 text-ignite-primary">
                  <Phone size={12} />
                </span>
                +62 21 555 0123
              </li>
              <li className="flex items-center gap-3 text-xs text-ignite-gray-300">
                <span className="flex h-7 w-7 items-center justify-center bg-ignite-800 border border-ignite-700 text-ignite-primary">
                  <Mail size={12} />
                </span>
                hello@talentcore.id
              </li>
            </ul>
          </div>

          {/* Link sections */}
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h4 className="relative text-white font-black mb-6 text-xs uppercase tracking-[0.25em] pl-3 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-3.5 before:w-0.5 before:bg-ignite-primary">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-ignite-gray-200 hover:text-ignite-primary transition-colors"
                      >
                        <span className="h-px w-0 bg-ignite-primary transition-all group-hover:w-3" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Socials row */}
        <div className="border-t border-ignite-700 pt-6 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs uppercase tracking-widest text-ignite-gray-400">
            {t('footer.rights')}
          </p>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.3em] text-ignite-gray-400 mr-1">
              {t('footer.connect')}
            </span>
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                className="group relative flex h-9 w-9 items-center justify-center bg-ignite-800 border border-ignite-700 text-ignite-gray-200 transition-all hover:border-ignite-primary hover:text-ignite-primary hover:shadow-[0_0_16px_rgba(255,107,0,0.35)]"
              >
                <Icon width={15} height={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom accent strip */}
      <div className="h-1 bg-gradient-to-r from-ignite-primary via-ignite-secondary to-ignite-accent" />
    </footer>
  );
};

export default Footer;
