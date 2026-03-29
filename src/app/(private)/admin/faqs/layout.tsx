'use client';
import { FaqManagementProvider } from './hooks';
export default function FaqsLayout({ children }: { children: React.ReactNode }) {
  return <FaqManagementProvider>{children}</FaqManagementProvider>;
}
