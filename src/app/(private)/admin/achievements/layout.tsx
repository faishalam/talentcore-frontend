'use client';
import { AchievementManagementProvider } from './hooks';
export default function AchievementsLayout({ children }: { children: React.ReactNode }) {
  return <AchievementManagementProvider>{children}</AchievementManagementProvider>;
}
