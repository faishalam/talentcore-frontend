'use client';
import { OfficeManagementProvider } from './hooks';
export default function OfficesLayout({ children }: { children: React.ReactNode }) {
  return <OfficeManagementProvider>{children}</OfficeManagementProvider>;
}
