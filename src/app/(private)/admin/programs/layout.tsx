'use client';
import { ProgramManagementProvider } from './hooks';
export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return <ProgramManagementProvider>{children}</ProgramManagementProvider>;
}
