'use client';
import { TeamManagementProvider } from './hooks';
export default function TeamsLayout({ children }: { children: React.ReactNode }) {
  return <TeamManagementProvider>{children}</TeamManagementProvider>;
}
