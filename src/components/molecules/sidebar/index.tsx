'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import useLogoutUser from '@/services/auth/useLogout';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import useGlobalContext from '@/app/(private)/hooks';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Gamepad2,
  Trophy,
  Newspaper,
  MessageSquare,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Building2,
  HelpCircle,
  Handshake,
  FileText,
  UserCog,
  Loader2,
  Sparkles,
  Megaphone,
  Images,
} from 'lucide-react';

type TMenuItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  group?: string;
};

const menuItems: TMenuItem[] = [
  {
    label: 'Dashboard',
    href: '/admin/dashboard',
    icon: <LayoutDashboard size={18} />,
    group: 'Main',
  },
  { label: 'Talents', href: '/admin/talents', icon: <Users size={18} />, group: 'Management' },
  { label: 'Teams', href: '/admin/teams', icon: <Gamepad2 size={18} />, group: 'Management' },
  { label: 'Games', href: '/admin/games', icon: <Gamepad2 size={18} />, group: 'Management' },
  { label: 'Matches', href: '/admin/matches', icon: <Trophy size={18} />, group: 'Management' },
  { label: 'News', href: '/admin/news', icon: <Newspaper size={18} />, group: 'Content' },
  { label: 'Gallery', href: '/admin/gallery', icon: <Images size={18} />, group: 'Content' },
  {
    label: 'Landing Hero',
    href: '/admin/landing-headlines',
    icon: <Megaphone size={18} />,
    group: 'Content',
  },
  {
    label: 'Foundation',
    href: '/admin/landing-foundations',
    icon: <Sparkles size={18} />,
    group: 'Content',
  },
  {
    label: 'Partners & Sponsors',
    href: '/admin/sponsors',
    icon: <Handshake size={18} />,
    group: 'Content',
  },
  { label: 'FAQs', href: '/admin/faqs', icon: <HelpCircle size={18} />, group: 'Content' },
  {
    label: 'Applications',
    href: '/admin/applications',
    icon: <FileText size={18} />,
    group: 'Recruitment',
  },
  {
    label: 'Inquiries',
    href: '/admin/inquiries',
    icon: <MessageSquare size={18} />,
    group: 'Recruitment',
  },
  { label: 'Offices', href: '/admin/offices', icon: <Building2 size={18} />, group: 'Settings' },
  { label: 'Users', href: '/admin/users', icon: <UserCog size={18} />, group: 'Settings' },
];

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const queryClient = useQueryClient();
  const { isLoadingDataProfile } = useGlobalContext();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sidebarMinimized') || 'false') as boolean;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsMinimized(saved);
    } catch {
      /* noop */
    }
  }, []);

  const { mutate: doLogout, isPending: isLoggingOut } = useLogoutUser({
    onSuccess: () => {
      router.push('/login');
      const keepKeys = ['rememberMe', 'savedEmail', 'savedPassword'];
      Object.keys(localStorage).forEach((key) => {
        if (!keepKeys.includes(key)) localStorage.removeItem(key);
      });
      queryClient.clear();
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      sessionStorage.removeItem('template-variables');
      toast.success('Logout Success');
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const refreshToken = Cookies.get('refreshToken');

  const isHidden = useMemo(() => pathname.includes('/messages'), [pathname]);

  useEffect(() => {
    localStorage.setItem('sidebarMinimized', JSON.stringify(isMinimized));
  }, [isMinimized]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileOpen]);

  if (isHidden) return null;

  const handleLogout = () => doLogout(refreshToken ?? '');

  const groups = ['Main', 'Management', 'Content', 'Recruitment', 'Settings'];

  const renderMenuItems = () =>
    groups.map((group) => {
      const items = menuItems.filter((item) => item.group === group);
      if (items.length === 0) return null;

      return (
        <div key={group} className="mb-2">
          {!isMinimized && (
            <div className="px-4 py-2">
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-white">
                {group}
              </span>
            </div>
          )}
          {isMinimized && <div className="mx-3 my-1 h-[1px] bg-ignite-700" />}
          {items.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                onClick={() => setIsMobileOpen(false)}
                title={isMinimized ? item.label : ''}
              >
                <div
                  className={`
                    group flex items-center gap-3 mx-2 px-3 py-2.5 transition-all duration-200 relative
                    ${isMinimized ? 'justify-center' : ''}
                    ${
                      isActive
                        ? 'bg-ignite-primary/10 text-ignite-primary'
                        : 'text-slate-300 hover:text-white hover:bg-ignite-800'
                    }
                  `}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-5 bg-ignite-primary" />
                  )}
                  <span
                    className={`shrink-0 ${isActive ? 'text-ignite-primary' : 'text-slate-300 group-hover:text-ignite-secondary'}`}
                  >
                    {item.icon}
                  </span>
                  {!isMinimized && (
                    <span
                      className={`text-xs font-semibold tracking-wider ${isActive ? 'text-ignite-primary' : ''}`}
                    >
                      {item.label}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      );
    });

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-ignite-900 border-b border-ignite-700 z-40 flex items-center justify-between px-4">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center font-black text-sm text-ignite-900 tracking-tighter">
            TC
          </div>
          <span className="text-sm font-black tracking-wider text-white uppercase">TalentCore</span>
        </Link>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 text-slate-400 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static top-0 left-0 h-screen flex flex-col z-50
          bg-ignite-900 border-r border-ignite-700
          transition-all duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
          ${isLoadingDataProfile ? 'lg:w-0 lg:opacity-0 lg:overflow-hidden lg:border-r-0' : isMinimized ? 'lg:w-[68px]' : 'lg:w-[220px]'}
          w-[260px]
        `}
      >
        {/* Header */}
        <div
          className={`h-14 flex items-center border-b border-ignite-700 shrink-0 ${isMinimized ? 'justify-center px-2' : 'justify-between px-4'}`}
        >
          {!isMinimized && (
            <Link href="/admin/dashboard" className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center font-black text-sm text-ignite-900 tracking-tighter">
                TC
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black tracking-wider text-white uppercase leading-none">
                  TalentCore
                </span>
                <span className="text-[8px] uppercase tracking-[0.2em] text-ignite-primary font-bold">
                  Admin Panel
                </span>
              </div>
            </Link>
          )}
          {isMinimized && (
            <Link href="/admin/dashboard">
              <div className="w-8 h-8 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center font-black text-sm text-ignite-900 tracking-tighter">
                TC
              </div>
            </Link>
          )}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1 text-slate-400 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Collapse toggle — desktop only */}
        <button
          onClick={() => setIsMinimized(!isMinimized)}
          className="hidden lg:flex absolute -right-3 top-[72px] w-6 h-6 bg-ignite-800 border border-ignite-700 items-center justify-center z-20 hover:border-ignite-primary/30 hover:text-ignite-primary text-slate-400 transition-colors"
          aria-label={isMinimized ? 'Expand sidebar' : 'Minimize sidebar'}
        >
          {isMinimized ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-3 scrollbar-thin">
          {renderMenuItems()}
        </div>

        {/* Logout — sticky bottom */}
        <div className="sticky bottom-0 border-t border-ignite-700 bg-ignite-900 shrink-0 z-10">
          <button
            type="button"
            disabled={isLoggingOut}
            onClick={handleLogout}
            title={isMinimized ? 'Logout' : ''}
            className={`
              w-full px-4 py-3 flex items-center gap-3 text-slate-400 hover:text-ignite-primary hover:bg-ignite-primary/5 transition-all
              ${isMinimized ? 'justify-center' : ''}
              ${isLoggingOut ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
            `}
          >
            {isLoggingOut ? <Loader2 size={18} className="animate-spin" /> : <LogOut size={18} />}
            {!isMinimized && (
              <span className="text-xs font-bold uppercase tracking-wider">
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Spacer for mobile top bar */}
      <div className="lg:hidden h-14" />
    </>
  );
};

export default Sidebar;
