'use client';
import { JobPostManagementProvider } from './hooks';
export default function JobPostsLayout({ children }: { children: React.ReactNode }) {
  return <JobPostManagementProvider>{children}</JobPostManagementProvider>;
}
