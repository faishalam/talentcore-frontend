'use client';
import { SiteSettingsManagementProvider } from './hooks';
export default function SiteSettingsLayout({ children }: { children: React.ReactNode }) {
  return <SiteSettingsManagementProvider>{children}</SiteSettingsManagementProvider>;
}
