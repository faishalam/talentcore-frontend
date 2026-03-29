'use client';

import { OfficesPublicProvider } from './hooks';

export default function OfficesLayout({ children }: { children: React.ReactNode }) {
  return <OfficesPublicProvider>{children}</OfficesPublicProvider>;
}
