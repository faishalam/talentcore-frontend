'use client';
import { LandingHeadlinesProvider } from './hooks';
export default function LandingHeadlinesLayout({ children }: { children: React.ReactNode }) {
  return <LandingHeadlinesProvider>{children}</LandingHeadlinesProvider>;
}
