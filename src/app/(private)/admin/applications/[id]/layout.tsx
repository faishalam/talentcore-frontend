'use client';
import { ApplicationDetailProvider } from './hooks';
export default function ApplicationDetailLayout({ children }: { children: React.ReactNode }) {
  return <ApplicationDetailProvider>{children}</ApplicationDetailProvider>;
}
