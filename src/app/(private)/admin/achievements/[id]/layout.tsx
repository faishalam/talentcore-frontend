'use client';
import { AchievementDetailProvider } from './hooks';
export default function AchievementDetailLayout({ children }: { children: React.ReactNode }) {
  return <AchievementDetailProvider>{children}</AchievementDetailProvider>;
}
