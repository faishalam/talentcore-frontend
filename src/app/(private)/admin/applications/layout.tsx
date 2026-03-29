'use client';
import { ApplicationManagementProvider } from './hooks';
export default function ApplicationsLayout({ children }: { children: React.ReactNode }) {
  return <ApplicationManagementProvider>{children}</ApplicationManagementProvider>;
}
