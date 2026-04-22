'use client';

import { LoginPublicProvider } from './hooks';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <LoginPublicProvider>{children}</LoginPublicProvider>;
}
