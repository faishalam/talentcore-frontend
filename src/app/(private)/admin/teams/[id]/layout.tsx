'use client';
import { TeamDetailProvider } from './hooks';
export default function TeamDetailLayout({ children }: { children: React.ReactNode }) {
  return <TeamDetailProvider>{children}</TeamDetailProvider>;
}
