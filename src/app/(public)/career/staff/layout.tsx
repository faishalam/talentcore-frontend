'use client';

import { StaffApplicationPublicProvider } from './hooks';

export default function StaffApplicationLayout({ children }: { children: React.ReactNode }) {
  return <StaffApplicationPublicProvider>{children}</StaffApplicationPublicProvider>;
}
