'use client';
import { FaqDetailProvider } from './hooks';
export default function FaqDetailLayout({ children }: { children: React.ReactNode }) {
  return <FaqDetailProvider>{children}</FaqDetailProvider>;
}
