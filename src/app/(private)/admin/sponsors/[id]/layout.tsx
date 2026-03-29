'use client';
import { SponsorDetailProvider } from './hooks';
export default function SponsorDetailLayout({ children }: { children: React.ReactNode }) {
  return <SponsorDetailProvider>{children}</SponsorDetailProvider>;
}
