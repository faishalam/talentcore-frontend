export type TDashboardOverviewStats = {
  total_talents: number;
  total_teams: number;
  total_matches: number;
  total_applications: number;
  total_applications_talent: number;
  total_applications_staff: number;
  total_inquiries: number;
  unread_inquiries: number;
  total_news: number;
  total_users: number;
};

export type TDashboardRecentActivityType = 'application' | 'inquiry' | 'news';

export type TDashboardRecentActivity = {
  type: TDashboardRecentActivityType;
  id: string;
  title: string;
  created_at: string;
};

export type TDashboardOverview = {
  stats: TDashboardOverviewStats;
  recent_activities: TDashboardRecentActivity[];
};
