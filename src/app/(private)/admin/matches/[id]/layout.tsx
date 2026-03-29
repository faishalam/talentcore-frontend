'use client';
import { MatchDetailProvider } from './hooks';
export default function MatchDetailLayout({ children }: { children: React.ReactNode }) {
  return <MatchDetailProvider>{children}</MatchDetailProvider>;
}
