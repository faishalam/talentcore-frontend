'use client';
import { OfficeDetailProvider } from './hooks';
export default function OfficeDetailLayout({ children }: { children: React.ReactNode }) {
  return <OfficeDetailProvider>{children}</OfficeDetailProvider>;
}
