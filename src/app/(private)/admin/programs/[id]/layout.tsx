'use client';
import { ProgramDetailProvider } from './hooks';
export default function ProgramDetailLayout({ children }: { children: React.ReactNode }) {
  return <ProgramDetailProvider>{children}</ProgramDetailProvider>;
}
