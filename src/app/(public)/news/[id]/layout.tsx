'use client';
import { NewsDetailProvider } from './hooks';

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <NewsDetailProvider>{children}</NewsDetailProvider>;
}
