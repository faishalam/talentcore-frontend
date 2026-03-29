'use client';
import { JobPostDetailProvider } from './hooks';
export default function JobPostDetailLayout({ children }: { children: React.ReactNode }) {
  return <JobPostDetailProvider>{children}</JobPostDetailProvider>;
}
