'use client';
import { MatchManagementProvider } from './hooks';
export default function MatchesLayout({ children }: { children: React.ReactNode }) {
  return <MatchManagementProvider>{children}</MatchManagementProvider>;
}
