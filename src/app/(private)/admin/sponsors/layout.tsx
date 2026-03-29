'use client';
import { SponsorManagementProvider } from './hooks';
export default function SponsorsLayout({ children }: { children: React.ReactNode }) {
  return <SponsorManagementProvider>{children}</SponsorManagementProvider>;
}
