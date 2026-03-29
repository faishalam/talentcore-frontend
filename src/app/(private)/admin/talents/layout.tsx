'use client';

import { TalentManagementProvider } from './hooks';

export default function TalentsLayout({ children }: { children: React.ReactNode }) {
  return <TalentManagementProvider>{children}</TalentManagementProvider>;
}
