'use client';
import { NewsDetailProvider } from './hooks';
export default function NewsDetailLayout({ children }: { children: React.ReactNode }) {
  return <NewsDetailProvider>{children}</NewsDetailProvider>;
}
