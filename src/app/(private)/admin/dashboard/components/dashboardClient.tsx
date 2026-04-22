'use client';

import { useDashboardContext } from '../hooks';
import useGlobalContext from '../../../hooks';
import {
  Users,
  Gamepad2,
  Trophy,
  Newspaper,
  Inbox,
  Briefcase,
  Mail,
  UserCog,
  Activity,
  ArrowUpRight,
  Sparkles,
  Bell,
  Clock,
  Zap,
} from 'lucide-react';
import { Skeleton } from '@mui/material';
import { TDashboardRecentActivityType } from '@/services/dashboard/types';

const formatDateTime = (iso: string) => {
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
};

const relativeTime = (iso: string) => {
  try {
    const diff = Date.now() - new Date(iso).getTime();
    const sec = Math.floor(diff / 1000);
    if (sec < 60) return 'just now';
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min} minutes ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr} hours ago`;
    const day = Math.floor(hr / 24);
    if (day < 7) return `${day} days ago`;
    const week = Math.floor(day / 7);
    if (week < 5) return `${week} weeks ago`;
    return formatDateTime(iso);
  } catch {
    return iso;
  }
};

const greetingByHour = () => {
  const h = new Date().getHours();
  if (h < 11) return 'Good morning';
  if (h < 15) return 'Good afternoon';
  if (h < 19) return 'Good evening';
  return 'Good night';
};

const activityMeta: Record<
  TDashboardRecentActivityType,
  {
    label: string;
    color: string;
    bgColor: string;
    icon: React.ReactNode;
    href: (id: string) => string;
  }
> = {
  application: {
    label: 'Application',
    color: 'text-ignite-primary',
    bgColor: 'bg-ignite-primary/10 border-ignite-primary/30',
    icon: <Briefcase size={14} />,
    href: (id) => `/admin/applications/${id}`,
  },
  inquiry: {
    label: 'Inquiry',
    color: 'text-slate-200',
    bgColor: 'bg-ignite-900 border-ignite-700',
    icon: <Mail size={14} />,
    href: (id) => `/admin/inquiries/${id}`,
  },
  news: {
    label: 'News',
    color: 'text-slate-200',
    bgColor: 'bg-ignite-900 border-ignite-700',
    icon: <Newspaper size={14} />,
    href: (id) => `/admin/news/${id}`,
  },
};

const quickLinks = [
  { label: 'Talents', href: '/admin/talents', icon: <Users size={22} /> },
  { label: 'Matches', href: '/admin/matches', icon: <Trophy size={22} /> },
  { label: 'News', href: '/admin/news', icon: <Newspaper size={22} /> },
  { label: 'Inquiries', href: '/admin/inquiries', icon: <Inbox size={22} /> },
  { label: 'Applications', href: '/admin/applications', icon: <Briefcase size={22} /> },
  { label: 'Users', href: '/admin/users', icon: <UserCog size={22} /> },
];

const DashboardClient = () => {
  const { dataDashboardOverview, isLoadingDataDashboardOverview, router } = useDashboardContext();
  const { dataProfile } = useGlobalContext();

  const stats = dataDashboardOverview?.stats;
  const activities = dataDashboardOverview?.recent_activities ?? [];

  const totalApps = stats?.total_applications ?? 0;
  const talentApps = stats?.total_applications_talent ?? 0;
  const staffApps = stats?.total_applications_staff ?? 0;
  const talentPct = totalApps > 0 ? Math.round((talentApps / totalApps) * 100) : 0;
  const staffPct = totalApps > 0 ? Math.round((staffApps / totalApps) * 100) : 0;

  const inquiryTotal = stats?.total_inquiries ?? 0;
  const unreadInquiries = stats?.unread_inquiries ?? 0;
  const inquiryReadPct =
    inquiryTotal > 0 ? Math.round(((inquiryTotal - unreadInquiries) / inquiryTotal) * 100) : 100;

  const statCards = [
    {
      label: 'Talents',
      value: stats?.total_talents,
      caption: 'Registered talents',
      icon: <Users size={18} />,
    },
    {
      label: 'Teams',
      value: stats?.total_teams,
      caption: 'Active teams',
      icon: <Gamepad2 size={18} />,
    },
    {
      label: 'Matches',
      value: stats?.total_matches,
      caption: 'Scheduled matches',
      icon: <Trophy size={18} />,
    },
    {
      label: 'News',
      value: stats?.total_news,
      caption: 'Published articles',
      icon: <Newspaper size={18} />,
    },
    {
      label: 'Users',
      value: stats?.total_users,
      caption: 'CMS accounts',
      icon: <UserCog size={18} />,
    },
    {
      label: 'Inquiries',
      value: stats?.total_inquiries,
      caption: 'Total messages received',
      icon: <Inbox size={18} />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero / Greeting */}
      <div className="relative overflow-hidden border border-ignite-700 bg-gradient-to-br from-ignite-900 via-ignite-800 to-ignite-900 p-6 md:p-8">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-ignite-primary/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-ignite-primary/40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-ignite-primary/40 pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-[2px] bg-ignite-primary"></div>
              <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
                Overview
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-tight">
              {greetingByHour()},{' '}
              <span className="text-ignite-primary">
                {dataProfile?.username ?? 'Admin'}
              </span>
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed mt-3 max-w-xl">
              Monitor TalentCore activity and manage all content from one place.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-4 min-w-[260px]">
            <button
              type="button"
              onClick={() => router.push('/admin/applications')}
              className="group relative overflow-hidden bg-ignite-900/60 border border-ignite-primary/40 hover:border-ignite-primary p-4 transition-all text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-ignite-primary/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-ignite-primary">
                    Applications
                  </span>
                  <Briefcase size={14} className="text-ignite-primary" />
                </div>
                {isLoadingDataDashboardOverview ? (
                  <Skeleton
                    variant="text"
                    width={50}
                    height={32}
                    sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
                  />
                ) : (
                  <p className="text-2xl font-black text-white leading-none">{totalApps}</p>
                )}
                <p className="text-[10px] text-slate-400 mt-1">total applications</p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => router.push('/admin/inquiries')}
              className="group relative overflow-hidden bg-ignite-900/60 border border-ignite-700 hover:border-slate-400 p-4 transition-all text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-300">
                    Unread
                  </span>
                  <Bell size={14} className="text-slate-300" />
                </div>
                {isLoadingDataDashboardOverview ? (
                  <Skeleton
                    variant="text"
                    width={50}
                    height={32}
                    sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
                  />
                ) : (
                  <p className="text-2xl font-black text-white leading-none">{unreadInquiries}</p>
                )}
                <p className="text-[10px] text-slate-400 mt-1">unread inquiries</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden bg-ignite-800 border border-ignite-700 p-5 hover:border-ignite-600 hover:-translate-y-0.5 transition-all"
          >
            <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-ignite-primary transition-all duration-300" />
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 bg-ignite-900 border border-ignite-700 text-slate-200">
                {stat.icon}
              </div>
            </div>
            {isLoadingDataDashboardOverview ? (
              <Skeleton
                variant="text"
                width={64}
                height={36}
                sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
              />
            ) : (
              <p className="text-3xl font-black mb-1 text-white leading-none">{stat.value ?? 0}</p>
            )}
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white mt-2">
              {stat.label}
            </p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">{stat.caption}</p>
          </div>
        ))}
      </div>

      {/* Insights row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="relative bg-ignite-800 border border-ignite-700 p-6 overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-ignite-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/30 pointer-events-none" />
          <div className="relative">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-6 h-[2px] bg-ignite-primary"></div>
                  <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
                    Applications
                  </span>
                </div>
                <p className="text-white text-lg font-black uppercase italic tracking-tight">
                  Application Distribution
                </p>
              </div>
              <button
                type="button"
                onClick={() => router.push('/admin/applications')}
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-ignite-primary hover:text-white transition-colors"
              >
                View <ArrowUpRight size={12} />
              </button>
            </div>

            {isLoadingDataDashboardOverview ? (
              <div className="space-y-4">
                <Skeleton
                  variant="rectangular"
                  height={12}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
                />
                <Skeleton
                  variant="rectangular"
                  height={60}
                  sx={{ bgcolor: 'rgba(255,255,255,0.04)' }}
                />
              </div>
            ) : (
              <>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-4xl font-black text-white leading-none">{totalApps}</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">
                    total applications
                  </span>
                </div>
                <div className="h-2 w-full bg-ignite-900 overflow-hidden flex">
                  <div
                    className="bg-ignite-primary h-full transition-all"
                    style={{ width: `${talentPct}%` }}
                  />
                  <div
                    className="bg-slate-400 h-full transition-all"
                    style={{ width: `${staffPct}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="bg-ignite-900/50 border border-ignite-primary/30 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 bg-ignite-primary"></span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-ignite-primary">
                        Talent
                      </span>
                    </div>
                    <p className="text-2xl font-black text-white leading-none">{talentApps}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{talentPct}% of total</p>
                  </div>
                  <div className="bg-ignite-900/50 border border-ignite-700 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 bg-slate-400"></span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">
                        Staff
                      </span>
                    </div>
                    <p className="text-2xl font-black text-white leading-none">{staffApps}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{staffPct}% of total</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="relative bg-ignite-800 border border-ignite-700 p-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-700 pointer-events-none" />
          <div className="relative">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-6 h-[2px] bg-slate-400"></div>
                  <span className="text-slate-300 text-[10px] font-black uppercase tracking-[0.3em]">
                    Inquiries
                  </span>
                </div>
                <p className="text-white text-lg font-black uppercase italic tracking-tight">
                  Inbox Status
                </p>
              </div>
              <button
                type="button"
                onClick={() => router.push('/admin/inquiries')}
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors"
              >
                View <ArrowUpRight size={12} />
              </button>
            </div>

            {isLoadingDataDashboardOverview ? (
              <div className="space-y-4">
                <Skeleton
                  variant="rectangular"
                  height={12}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
                />
                <Skeleton
                  variant="rectangular"
                  height={60}
                  sx={{ bgcolor: 'rgba(255,255,255,0.04)' }}
                />
              </div>
            ) : (
              <>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-4xl font-black text-white leading-none">
                    {inquiryReadPct}%
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">
                    read
                  </span>
                </div>
                <div className="h-2 w-full bg-ignite-900 overflow-hidden">
                  <div
                    className="bg-slate-300 h-full transition-all"
                    style={{ width: `${inquiryReadPct}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="bg-ignite-900/50 border border-ignite-700 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 bg-slate-400"></span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">
                        Total
                      </span>
                    </div>
                    <p className="text-2xl font-black text-white leading-none">{inquiryTotal}</p>
                    <p className="text-[10px] text-slate-400 mt-1">messages received</p>
                  </div>
                  <div className="bg-ignite-900/50 border border-ignite-primary/30 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 bg-ignite-primary"></span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-ignite-primary">
                        Unread
                      </span>
                    </div>
                    <p className="text-2xl font-black text-white leading-none">{unreadInquiries}</p>
                    <p className="text-[10px] text-slate-400 mt-1">need review</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Quick Links + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-[2px] bg-ignite-primary"></div>
            <span className="text-ignite-primary text-[10px] font-black uppercase tracking-[0.3em]">
              Quick Access
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickLinks.map((link, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => router.push(link.href)}
                className="group relative overflow-hidden bg-ignite-800 border border-ignite-700 p-5 hover:border-ignite-600 hover:-translate-y-0.5 transition-all text-left"
              >
                <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-ignite-primary transition-all duration-300" />
                <div className="relative flex flex-col gap-3">
                  <div className="text-slate-200 group-hover:text-ignite-primary transition-colors">
                    {link.icon}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-white uppercase tracking-widest">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="w-full group relative overflow-hidden border border-ignite-700 bg-ignite-800 hover:border-ignite-primary/50 p-4 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles size={16} className="text-ignite-primary" />
                <span className="text-[11px] font-black uppercase tracking-widest text-white">
                  View Public Site
                </span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-slate-400 group-hover:text-white transition-colors"
              />
            </div>
          </button>
        </div>

        <div className="lg:col-span-2 relative bg-ignite-800 border border-ignite-700 p-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-700 pointer-events-none" />
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-6 h-[2px] bg-slate-400"></div>
                <span className="text-slate-300 text-[10px] font-black uppercase tracking-[0.3em]">
                  Live Feed
                </span>
              </div>
              <p className="text-white text-lg font-black uppercase italic tracking-tight">
                Recent Activity
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-ignite-900/60 border border-ignite-700 text-slate-300">
              <Zap size={10} className="text-slate-400" />
              {activities.length} item
            </span>
          </div>

          {isLoadingDataDashboardOverview ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Skeleton
                  key={idx}
                  variant="rectangular"
                  height={64}
                  sx={{ bgcolor: 'rgba(255,255,255,0.04)' }}
                />
              ))}
            </div>
          ) : activities.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-slate-500 gap-3 border border-dashed border-ignite-700">
              <Activity size={28} />
              <p className="text-sm">No recent activity</p>
            </div>
          ) : (
            <ol className="relative space-y-1">
              <span
                aria-hidden
                className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-ignite-700 via-ignite-700 to-transparent"
              />
              {activities.map((activity) => {
                const meta = activityMeta[activity.type];
                if (!meta) return null;
                return (
                  <li key={`${activity.type}-${activity.id}`} className="relative">
                    <button
                      type="button"
                      onClick={() => router.push(meta.href(activity.id))}
                      className="w-full group relative flex items-start gap-4 py-3 pl-1 pr-3 text-left hover:bg-ignite-900/50 transition-colors"
                    >
                      <span
                        className={`relative shrink-0 w-8 h-8 inline-flex items-center justify-center border ${meta.bgColor} ${meta.color} z-10`}
                      >
                        {meta.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className={`text-[9px] font-black uppercase tracking-widest ${meta.color}`}
                          >
                            {meta.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                            <Clock size={10} />
                            {relativeTime(activity.created_at)}
                          </span>
                        </div>
                        <p className="text-white text-sm font-medium truncate group-hover:text-ignite-primary transition-colors">
                          {activity.title}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 mt-2 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardClient;
