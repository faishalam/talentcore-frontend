'use client';

import { ContactPublicProvider } from './hooks';

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <ContactPublicProvider>{children}</ContactPublicProvider>;
}
