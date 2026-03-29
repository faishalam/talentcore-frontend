'use client';

import { ProgramsPublicProvider } from './hooks';

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return <ProgramsPublicProvider>{children}</ProgramsPublicProvider>;
}
