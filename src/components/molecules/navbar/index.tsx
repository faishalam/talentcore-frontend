'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Home,
  Users,
  Gamepad2,
  Trophy,
  Briefcase,
  LayoutDashboard,
  Newspaper,
  UserPlus,
  Inbox,
  Settings,
  LogOut,
  Menu,
  X,
  Building2,
  MessageSquare,
  ChevronDown,
  Swords,
} from 'lucide-react';
import LanguageSwitcher from '@/components/atoms/language-switcher';
import { useI18n } from '@/i18n/I18nProvider';

type TNavLink = {
  type: 'link';
  name: string;
  path: string;
  icon: React.ReactNode;
};

type TNavDropdown = {
  type: 'dropdown';
  name: string;
  icon: React.ReactNode;
  items: { name: string; path: string; icon: React.ReactNode; desc: string }[];
};

type TNavItem = TNavLink | TNavDropdown;

type TAdminLink = {
  name: string;
  path: string;
  icon: React.ReactNode;
};

function DropdownMenu({ item, pathname }: { item: TNavDropdown; pathname: string }) {
  const isActive = item.items.some((i) => pathname.startsWith(i.path));
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={`relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
          isActive ? 'text-ignite-accent' : 'text-ignite-gray-400 hover:text-white'
        }`}
      >
        {isActive && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-transparent via-ignite-accent to-transparent"></div>
        )}
        {item.icon}
        <span>{item.name}</span>
        <ChevronDown
          size={11}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown panel */}
      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${
          open
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-1 pointer-events-none'
        }`}
        style={{ minWidth: '200px' }}
      >
        {/* Arrow */}
        <div className="absolute top-[7px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-ignite-800 border-l border-t border-ignite-700 rotate-45 z-10"></div>

        <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
          {/* top accent */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-ignite-primary/60 to-transparent"></div>

          {item.items.map((child, idx) => {
            const childActive = pathname.startsWith(child.path);
            return (
              <Link
                key={child.path}
                href={child.path}
                className={`flex items-start gap-3 px-4 py-3 transition-all group ${
                  idx < item.items.length - 1 ? 'border-b border-ignite-700' : ''
                } ${childActive ? 'bg-ignite-primary/8' : 'hover:bg-ignite-900/60'}`}
              >
                <div
                  className={`mt-0.5 flex-shrink-0 transition-colors ${
                    childActive ? 'text-ignite-primary' : 'text-ignite-gray-700 group-hover:text-ignite-primary'
                  }`}
                >
                  {child.icon}
                </div>
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider leading-none mb-0.5 ${
                      childActive ? 'text-ignite-accent' : 'text-ignite-gray-100 group-hover:text-white'
                    }`}
                  >
                    {child.name}
                  </p>
                  <p className="text-[11px] text-ignite-gray-700 group-hover:text-ignite-gray-600 transition-colors">
                    {child.desc}
                  </p>
                </div>
                {childActive && (
                  <div className="ml-auto w-1 self-stretch bg-ignite-primary flex-shrink-0"></div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const { t } = useI18n();

  const isAdmin = pathname.startsWith('/admin');

  const navItems: TNavItem[] = [
    { type: 'link', name: t('nav.home'), path: '/home', icon: <Home size={14} /> },
    { type: 'link', name: t('nav.foundation'), path: '/foundation', icon: <Users size={14} /> },
    {
      type: 'dropdown',
      name: t('nav.competitive'),
      icon: <Trophy size={14} />,
      items: [
        {
          name: t('nav.games'),
          path: '/games',
          icon: <Gamepad2 size={14} />,
          desc: t('nav.gamesDesc'),
        },
        {
          name: t('nav.roster'),
          path: '/roaster',
          icon: <Users size={14} />,
          desc: t('nav.rosterDesc'),
        },
        {
          name: t('nav.matches'),
          path: '/matches',
          icon: <Swords size={14} />,
          desc: t('nav.matchesDesc'),
        },
      ],
    },
    { type: 'link', name: t('nav.news'), path: '/news', icon: <Newspaper size={14} /> },
    {
      type: 'dropdown',
      name: t('nav.joinUs'),
      icon: <Briefcase size={14} />,
      items: [
        {
          name: t('nav.career'),
          path: '/career',
          icon: <Briefcase size={14} />,
          desc: t('nav.careerDesc'),
        },
        {
          name: t('nav.offices'),
          path: '/offices',
          icon: <Building2 size={14} />,
          desc: t('nav.officesDesc'),
        },
        {
          name: t('nav.contact'),
          path: '/contact',
          icon: <MessageSquare size={14} />,
          desc: t('nav.contactDesc'),
        },
      ],
    },
  ];

  const adminLinks: TAdminLink[] = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={14} /> },
    { name: 'Content', path: '/admin/content', icon: <Newspaper size={14} /> },
    { name: 'Matches', path: '/admin/matches', icon: <Trophy size={14} /> },
    { name: 'Recruitment', path: '/admin/recruitment', icon: <UserPlus size={14} /> },
    { name: 'Inbox', path: '/admin/inbox', icon: <Inbox size={14} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={14} /> },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300">
      {/* Top accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-ignite-accent to-transparent opacity-60"></div>

      <div
        className={`${isAdmin ? 'bg-ignite-800/95' : 'bg-ignite-900/90'} backdrop-blur-xl border-b border-ignite-accent/10`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group flex-shrink-0">
              <div className="relative">
                <div className="w-9 h-9 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center font-black text-lg text-ignite-900 tracking-tighter">
                  TC
                </div>
                <div className="absolute -inset-0.5 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner opacity-30 blur-sm -z-10 group-hover:opacity-50 transition-opacity"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black tracking-wider text-white leading-none uppercase">
                  TALENTCORE
                </span>
                <span className="text-[8px] uppercase tracking-[0.3em] text-ignite-primary font-bold">
                  Esports Foundation
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-0.5">
              {isAdmin
                ? adminLinks.map((link) => (
                    <Link
                      key={link.path}
                      href={link.path}
                      className={`relative px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 ${
                        pathname === link.path ? 'text-ignite-accent' : 'text-ignite-gray-400 hover:text-white'
                      }`}
                    >
                      {pathname === link.path && (
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-transparent via-ignite-accent to-transparent"></div>
                      )}
                      {link.icon}
                      <span>{link.name}</span>
                    </Link>
                  ))
                : navItems.map((item) =>
                    item.type === 'link' ? (
                      <Link
                        key={item.path}
                        href={item.path}
                        className={`relative px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 ${
                          pathname.startsWith(item.path)
                            ? 'text-ignite-accent'
                            : 'text-ignite-gray-400 hover:text-white'
                        }`}
                      >
                        {pathname.startsWith(item.path) && (
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-transparent via-ignite-accent to-transparent"></div>
                        )}
                        {item.icon}
                        <span>{item.name}</span>
                      </Link>
                    ) : (
                      <DropdownMenu key={item.name} item={item} pathname={pathname} />
                    ),
                  )}

              <div className="ml-3 pl-3 border-l border-ignite-700 flex items-center">
                {isAdmin ? (
                  <Link
                    href="/"
                    className="px-3 py-1.5 bg-ignite-700 hover:bg-ignite-600 text-white clip-corner text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-1.5"
                  >
                    <LogOut size={14} />
                    <span>Exit</span>
                  </Link>
                ) : (
                  <LanguageSwitcher />
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-ignite-gray-400 hover:text-ignite-accent transition-colors"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden absolute top-[calc(100%-2px)] w-full bg-ignite-800/98 backdrop-blur-xl border-b border-ignite-accent/10 transition-all duration-300 transform ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {isAdmin
            ? adminLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 text-sm font-bold uppercase tracking-wider ${
                    pathname === link.path
                      ? 'text-ignite-accent border-l-2 border-ignite-accent bg-ignite-accent/5'
                      : 'text-ignite-gray-400 hover:text-white border-l-2 border-transparent'
                  }`}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              ))
            : navItems.map((item) =>
                item.type === 'link' ? (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 text-sm font-bold uppercase tracking-wider ${
                      pathname.startsWith(item.path)
                        ? 'text-ignite-accent border-l-2 border-ignite-accent bg-ignite-accent/5'
                        : 'text-ignite-gray-400 hover:text-white border-l-2 border-transparent'
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ) : (
                  <div key={item.name}>
                    <button
                      onClick={() =>
                        setMobileExpanded(mobileExpanded === item.name ? null : item.name)
                      }
                      className={`w-full flex items-center justify-between px-4 py-3 text-sm font-bold uppercase tracking-wider border-l-2 ${
                        item.items.some((i) => pathname.startsWith(i.path))
                          ? 'text-ignite-accent border-ignite-accent bg-ignite-accent/5'
                          : 'text-ignite-gray-400 hover:text-white border-transparent'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {item.icon}
                        <span>{item.name}</span>
                      </div>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          mobileExpanded === item.name ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileExpanded === item.name && (
                      <div className="ml-4 border-l border-ignite-700 pl-3 space-y-1 mt-1 mb-2">
                        {item.items.map((child) => (
                          <Link
                            key={child.path}
                            href={child.path}
                            onClick={() => {
                              setIsOpen(false);
                              setMobileExpanded(null);
                            }}
                            className={`flex items-center gap-3 px-3 py-2.5 text-sm font-bold uppercase tracking-wider ${
                              pathname.startsWith(child.path)
                                ? 'text-ignite-primary'
                                : 'text-ignite-gray-600 hover:text-white'
                            }`}
                          >
                            {child.icon}
                            <span>{child.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ),
              )}

          <div className="pt-4 mt-2 border-t border-ignite-700">
            {isAdmin ? (
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-ignite-primary to-ignite-secondary text-ignite-900 clip-corner font-black uppercase tracking-wider text-sm"
              >
                Exit CMS
              </Link>
            ) : (
              <div className="flex justify-center">
                <LanguageSwitcher />
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
