'use client';
import { NewsManagementProvider } from './hooks';
export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <NewsManagementProvider>{children}</NewsManagementProvider>;
}
